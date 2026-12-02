---
title: "Designing Reliable Event-Driven Systems with Kafka"
description: "Exploring reliable event delivery with Kafka, from transactional outbox and idempotency to retries, ordering and consumer lag."
date: "2026-12-01"
dateLabel: "Updated Dec 1, 2026"
category: "Distributed Systems"
cover: "assets/images/covers/designing-reliable-event-driven-systems-with-kafka.webp"
coverAlt: "Event-driven systems with Kafka"
fallback: "events"
hashnode: "https://radhikanarang.hashnode.dev/designing-reliable-event-driven-systems-with-kafka"
draft: false
order: 0
---

Event-driven architecture is commonly used in distributed systems where multiple services need to communicate without being tightly coupled to each other. Instead of making synchronous API calls between services, a service can publish events that other services can consume and process asynchronously.

Apache Kafka is widely used for building such systems.

Let's understand this with the help of a notification system.

Consider an application where multiple services need to send notifications to users:

- Order Service: Order confirmations, shipment updates and cancellations.
- Payment Service: Successful payments and refund notifications.
- Account Service: Login alerts and password change notifications.
- Marketing Service: Promotional offers and campaigns.

These notifications can be sent to users through different channels such as Email, WhatsApp, and SMS Notifications, depending on their preferences.

One way to design this system would be to have a centralized Notification Service that makes synchronous API calls to the respective notification providers.

But what if the WhatsApp API is temporarily unavailable? Should it affect the delivery of emails? What happens when the system receives thousands of notification requests during a festive sale?

We wouldn't want the calling services to wait until all the notifications have been delivered.

This is where Kafka comes into the picture.

However, introducing Kafka into our system doesn't automatically make it reliable. We still need to handle scenarios where events might be lost, processed multiple times or processed out of order.

In this article, let's look at how we can design a reliable event-driven system and handle failures at different stages of event processing.

## Understanding the Architecture

Let's first understand how our notification system would work.

1. Different services send notification requests to the Notification Service.
2. The Notification Service validates the request, determines the applicable notification channels and persists the request in its database.
3. It publishes a `NotificationRequested` event to Kafka through a producer.
4. Different consumers consume the event and process notifications for their respective channels.
5. Each consumer communicates with an external notification provider to deliver the notification.

A simplified architecture of our system would look like this:

```text
  Order Service   Payment Service   Account Service
       |                |                 |
       +----------------+-----------------+
                        |
                        v
               Notification Service
                  (Kafka Producer)
                        |
                        v
                      Kafka
              notification-events
                        |
          +-------------+-------------+
          |             |             |
          v             v             v
        Email        WhatsApp        SMS
       Consumer      Consumer      Consumer
          |             |             |
          v             v             v
        Email        WhatsApp        SMS
       Provider      Provider      Provider
```

Each notification channel will have its own consumer group.

| Consumer Group | Responsibility |
| --- | --- |
| email-consumer-group | Sending emails |
| whatsapp-consumer-group | Sending WhatsApp messages |
| sms-consumer-group | Sending text messages |

Since these consumers belong to different consumer groups, each group can independently consume the same event and determine whether the notification needs to be sent through its channel.

If the WhatsApp provider is unavailable, it doesn't necessarily affect the processing of email or SMS notifications.

Similarly, if we want to introduce another notification channel in the future, we can introduce a new consumer group without changing how the producer publishes events, provided the existing event contract supports it.

This helps us achieve loose coupling and allows different components of our system to scale independently.

Now, let's look at some of the problems that can occur in this architecture and how we can handle them.

## Problem 1: What if the Service Crashes After Saving Data but Before Publishing an Event?

Consider the following implementation in our Notification Service:

```java
public void createNotification(Notification notification) {

    notificationRepository.save(notification);

    kafkaTemplate.send(
        "notification-events",
        notification.getUserId(),
        new NotificationRequestedEvent(notification)
    );
}
```

There are two operations happening here:

1. Saving the notification request in the database.
2. Publishing the corresponding event to Kafka.

There might be a case where the database operation succeeds, but the application crashes before publishing the event to Kafka.

The notification request exists in our database, but none of the consumers are aware of it. As a result, the notification will never be delivered unless we have a recovery mechanism in place.

The reverse scenario is also possible in certain implementations. If the event is published before the database transaction commits and the transaction subsequently fails, consumers might process a notification request that doesn't exist in our database.

This problem is known as the **Dual Write Problem**.

### Transactional Outbox Pattern

One way to solve this problem is by using the Transactional Outbox Pattern.

Instead of directly publishing the event to Kafka, we will save the event in another table called the `outbox` table. Both the notification request and its corresponding event will be persisted as part of the same database transaction.

```text
         Database Transaction
                  |
          +-------+-------+
          |               |
          v               v
   Save Notification   Save Event
                        in Outbox
          |               |
          +-------+-------+
                  |
                  v
           Commit Transaction
```

Our outbox table might look something like this:

| event_id | notification_id | event_type | status |
| --- | --- | --- | --- |
| EVT-101 | NOT-1001 | NotificationRequested | NEW |
| EVT-102 | NOT-1002 | NotificationRequested | NEW |

We can implement this as follows:

```java
@Transactional
public void createNotification(Notification notification) {

    notificationRepository.save(notification);

    OutboxEvent event =
        new OutboxEvent(
            UUID.randomUUID().toString(),
            notification.getId(),
            "NotificationRequested",
            serialize(notification)
        );

    outboxRepository.save(event);
}
```

Since both operations are performed within the same database transaction, either both records will be persisted or neither of them will be.

Now, we need a separate process that reads unpublished events from the outbox table and publishes them to Kafka.

```text
          Notification Service
                   |
                   v
           Database Transaction
                   |
           +-------+-------+
           |               |
           v               v
     Notifications     Outbox Table
                           |
                           v
                    Event Publisher
                           |
                           v
                         Kafka
```

The Event Publisher marks an outbox record as published only after receiving a successful acknowledgement from Kafka.

Even if the Notification Service crashes after committing the database transaction, the event will still be available in the outbox table. The publisher can pick it up and publish it to Kafka once it recovers.

### What if the Event Publisher Crashes?

Consider another scenario:

1. The Event Publisher reads an event from the outbox table.
2. It successfully publishes the event to Kafka.
3. It crashes before updating the status of the event in the outbox table.
4. After restarting, it reads and publishes the same event again.

Now, we might have duplicate events in Kafka.

The Transactional Outbox Pattern ensures that the notification request and its corresponding event are persisted atomically. It doesn't guarantee that the event will be published exactly once.

We will have to handle duplicate events at the consumer end as well.

### Change Data Capture (CDC)

Instead of having a separate process continuously poll the outbox table, we can also use Change Data Capture.

Tools such as Debezium can capture committed changes from the database transaction log and publish the corresponding outbox events to Kafka.

This avoids the need for continuously querying the outbox table.

Both approaches help us ensure that a committed notification request doesn't lose its corresponding event if the application or Kafka is temporarily unavailable.

## Problem 2: What if Kafka or the Producer Fails?

Now that we have a mechanism to reliably create events, let's see what can go wrong while publishing them to Kafka.

When a producer sends a message to Kafka, how does it know whether the message has been successfully written?

There might be a network failure, or the Kafka broker might become unavailable while the producer is publishing the event.

To handle such scenarios, we need to understand Kafka's acknowledgement and retry mechanisms.

### Kafka Acknowledgements

Kafka provides different acknowledgement configurations through the `acks` property.

**acks = 0**

- The producer doesn't wait for an acknowledgement from the Kafka broker.
- This reduces the overhead of waiting for a response.
- However, the producer has no confirmation that the message has been successfully received by Kafka.

**acks = 1**

- The producer receives an acknowledgement once the leader broker writes the message to its local log.
- It doesn't wait for the message to be replicated to the follower brokers.
- If the leader fails before replication takes place, the message might be lost.

**acks = all**

- The leader waits for all the current in-sync replicas to acknowledge the write.
- This provides stronger durability guarantees compared to the previous configurations.

For important notifications such as payment confirmations or security alerts, we would generally prefer `acks=all`.

In addition to this, we can configure `min.insync.replicas` to ensure that a minimum number of in-sync replicas are available before a write is accepted.

For example, consider the following configuration:

```properties
acks=all
min.insync.replicas=2
```

If our topic has a replication factor of 3, a write requires at least two replicas to be in sync. If fewer than two replicas are in sync, Kafka will reject the write instead of accepting it with reduced durability.

### Handling Duplicate Messages During Producer Retries

Consider the following scenario:

1. The producer sends a notification event to Kafka.
2. Kafka successfully writes the event.
3. Due to a network failure, the acknowledgement doesn't reach the producer.
4. The producer retries publishing the event.

Without an appropriate mechanism, we might end up with two copies of the same event in Kafka.

Kafka supports idempotent producers to handle duplicate writes caused by producer retries.

We can enable this using:

```properties
enable.idempotence=true
acks=all
```

Kafka uses producer identifiers and sequence numbers to identify duplicate writes within the supported producer session.

However, we should understand that producer idempotency doesn't eliminate all possible duplicate business events.

For example, if our Event Publisher reads the same outbox record after restarting and publishes it again as a new send operation, Kafka's producer idempotency alone might not prevent the duplicate.

Hence, we should associate a unique event ID with every event and retain the same ID whenever that event is republished.

## Problem 3: What if a Consumer Processes an Event but Crashes Before Committing the Offset?

Let's consider the Email Consumer in our notification system.

The consumer receives a `NotificationRequested` event, sends an email to the user and then commits its Kafka offset.

What if the consumer crashes after successfully sending the email but before committing the offset?

When the consumer restarts, it might consume the same event again. As a result, the user might receive the same email twice.

To understand how we can handle this scenario, let's first understand the different delivery semantics.

### At-Most-Once Delivery

In this approach, the consumer commits the offset before processing the event.

```text
       Receive Event
             |
             v
       Commit Offset
             |
             v
       Process Event
```

If the consumer crashes after committing the offset but before sending the notification, the event won't normally be consumed again by that consumer group.

Hence, the user might never receive the notification.

In this approach, an event might be processed once or not processed at all.

### At-Least-Once Delivery

Here, the consumer processes the event first and commits the offset only after processing it successfully.

```text
       Receive Event
             |
             v
       Process Event
             |
             v
       Commit Offset
```

If the consumer crashes after processing the event but before committing the offset, the event might be consumed again.

This reduces the possibility of losing unprocessed events, but introduces the possibility of duplicate processing.

For our notification system, at-least-once delivery combined with idempotent processing would be a practical approach.

### Exactly-Once Processing

Kafka also supports transactional processing for workflows where a consumer reads events from a Kafka topic, processes them and publishes the resulting events to another Kafka topic.

The output events and the consumed offsets can be committed as part of the same Kafka transaction.

However, this guarantee doesn't automatically extend to external systems such as databases, email providers or WhatsApp APIs.

In our notification system, sending an email and committing the Kafka offset are two separate operations.

Kafka cannot roll back an email that has already been sent if the offset commit fails.

So how do we handle this?

## Making Consumers Idempotent

Idempotency means that performing the same operation multiple times produces the same intended result as performing it once.

In our system, we wouldn't want a user to receive multiple copies of the same notification just because the corresponding event was consumed multiple times.

Consider the following notification event:

```json
{
    "eventId": "EVT-101",
    "notificationId": "NOT-1001",
    "userId": "USR-101",
    "eventType": "NotificationRequested",
    "notificationType": "ORDER_CONFIRMED",
    "referenceId": "ORD-1001",
    "channels": ["EMAIL", "WHATSAPP"],
    "timestamp": "2026-12-01T10:30:00Z"
}
```

Since this event specifies Email and WhatsApp as the notification channels, both the Email and WhatsApp consumer groups will process it. The SMS consumer group will skip it.

Now, let's say the Email Consumer receives this event twice.

One approach would be to maintain a record of processed event IDs. Before sending a notification, the consumer can check whether the corresponding event has already been processed.

However, there is a problem with this approach.

If we mark an event as processed before sending the email and the provider call fails, we might lose the notification.

If we mark it as processed after sending the email and the application crashes before updating the database, we might send the same email again.

Since sending a notification involves an external API call, we cannot perform both operations within a single database transaction.

### Using a Notification Delivery Table

Instead of directly sending notifications from the Kafka consumer, we can introduce a notification delivery table.

Each record in this table represents a notification that needs to be delivered through a particular channel.

| notification_id | channel | status |
| --- | --- | --- |
| NOT-1001 | EMAIL | SENT |
| NOT-1001 | WHATSAPP | PENDING |
| NOT-1002 | SMS | FAILED |

We can have a unique constraint on the combination of `notification_id` and `channel`.

This allows the same notification to be delivered through multiple channels while preventing duplicate delivery jobs for the same channel.

The consumer flow would now look like this:

```text
         Consume Kafka Event
                  |
                  v
       Is Channel Applicable?
            /           \
          No             Yes
          |               |
          |               v
          |      Persist Delivery Job
          |               |
          +-------+-------+
                  |
                  v
            Commit Offset
```

A simplified implementation for the Email Consumer would look like this:

```java
@Transactional
public void processEvent(NotificationRequestedEvent event) {

    if (!event.getChannels().contains(Channel.EMAIL)) {
        return;
    }

    deliveryRepository.insertIfAbsent(
        event.getNotificationId(),
        Channel.EMAIL,
        DeliveryStatus.PENDING
    );
}
```

Here, `insertIfAbsent` represents an atomic database operation backed by the unique constraint.

For example, in PostgreSQL, this can be implemented using:

```sql
INSERT INTO notification_delivery
    (notification_id, channel, status)
VALUES
    ('NOT-1001', 'EMAIL', 'PENDING')
ON CONFLICT (notification_id, channel)
DO NOTHING;
```

The Kafka offset will be committed only after the database transaction succeeds.

Even if the consumer crashes before committing the offset, processing the same event again won't create another delivery job.

A separate delivery worker will pick up pending jobs, send the notifications and update their status.

### Does This Completely Solve the Duplicate Notification Problem?

Not necessarily.

Consider the following scenario:

1. The delivery worker picks up a pending email notification.
2. The email provider successfully accepts the notification.
3. The delivery worker crashes before updating the status to `SENT`.
4. Another worker retries the notification after recovery.

The user might still receive two emails.

If the notification provider supports idempotency keys, we can use a combination of notification ID and channel as the idempotency key.

```text
NOT-1001:EMAIL
```

Whenever the worker retries the same notification, it will send the same idempotency key to the provider.

The provider can identify that the request has already been processed and avoid performing the operation again.

We also need to ensure that multiple delivery workers don't pick up the same pending job concurrently. This can be handled using atomic status transitions, database locking or a lease-based mechanism.

If the external provider doesn't support idempotency or reliable request-status lookup, it might not be possible to completely eliminate duplicate notifications.

This is an important consideration when designing event-driven systems that interact with external services.

## Problem 4: What if a Consumer or Delivery Worker Cannot Process an Event?

There can be multiple reasons why a notification cannot be processed successfully:

- The notification provider is temporarily unavailable.
- The provider API is timing out.
- The provider has rate-limited our requests.
- The notification template is invalid.
- The recipient's contact information is invalid.
- The database is temporarily unavailable.

Should we handle all these failures in the same way?

For example, if the WhatsApp provider is temporarily unavailable, retrying the request after some time might help.

However, if the recipient's phone number is invalid, retrying the same request multiple times wouldn't solve the problem.

We can broadly categorize these failures into:

| Failure Type | Examples | Handling |
| --- | --- | --- |
| Transient | Network timeout, temporary unavailability | Retry |
| Rate limiting | Provider returns HTTP 429 | Retry based on provider limits |
| Permanent | Invalid phone number, malformed payload | Mark as failed |
| Unknown | Unexpected application exception | Limited retries and investigation |

### Retry Mechanism

For transient failures, we can retry the operation.

However, continuously retrying a failed request can put additional load on an already unhealthy service.

Consider a scenario where the WhatsApp provider is unavailable for 10 minutes and thousands of notification requests are continuously being retried.

Instead of retrying immediately, we can use exponential backoff.

| Retry Attempt | Delay |
| --- | --- |
| 1 | 1 second |
| 2 | 2 seconds |
| 3 | 4 seconds |
| 4 | 8 seconds |
| 5 | 16 seconds |

We can also introduce jitter, which adds randomness to the retry delay so that all the workers don't retry at the same time.

For rate-limiting failures, we should also respect the `Retry-After` header if provided by the external service.

Apart from the retry count, we can maintain a `next_retry_at` column in our notification delivery table.

This allows workers to pick up failed notification jobs only when they are eligible for retry.

For prolonged provider outages, a circuit breaker can also help prevent repeated calls to an unavailable service.

### Dead Letter Queue (DLQ)

There might be a case where an event cannot be processed even after the configured number of retry attempts.

Instead of indefinitely retrying such events, we can move them to a separate topic called the Dead Letter Queue.

For our system, we can have separate DLQ topics for different notification channels.

```text
email-notification-dlq
whatsapp-notification-dlq
sms-notification-dlq
```

For example:

```text
          WhatsApp Delivery Job
                    |
                    v
             Send Notification
                    |
                  Failed
                    |
                    v
             Retry with Backoff
                    |
          Retry Attempts Exhausted
                    |
                    v
         whatsapp-notification-dlq
```

A DLQ event should contain sufficient information to investigate the failure:

- Original event payload or a reference to it.
- Event ID and notification ID.
- Notification channel.
- Original Kafka topic, partition and offset, if available.
- Reason for failure.
- Number of retry attempts.
- Timestamp of failure.

Sensitive information should be masked or excluded wherever possible.

Once the underlying issue is resolved, we can replay the failed notifications.

For example, if a notification template was incorrectly configured, we can fix the template and reprocess the corresponding failed delivery jobs.

However, while replaying notifications, we should check whether:

- The notification has already been delivered.
- The notification is still relevant.
- The notification has expired.

There is no point in sending a one-time password several hours after it was generated.

Also, since our delivery worker processes persisted jobs independently of Kafka, retrying a provider call doesn't require us to consume the original Kafka event again.

If we publish failed delivery jobs to a Kafka DLQ, we can use an outbox mechanism to reliably persist the failure state and its corresponding DLQ event.

## Problem 5: How Do We Maintain the Ordering of Events?

Consider the following notifications for an order:

```text
Order Confirmed
Order Shipped
Order Delivered
```

Ideally, we wouldn't want the user to receive an order delivered notification before receiving the order shipped notification.

Since we have multiple consumers processing events concurrently, how do we ensure that the events are processed in the required order?

### Partitioning in Kafka

A Kafka topic can be divided into multiple partitions.

Kafka guarantees the ordering of records within a partition, but not across different partitions of a topic.

For example:

```text
notification-events

Partition 0:
-------------------------------
OrderConfirmed  (ORD-1001)
OrderShipped    (ORD-1001)
OrderDelivered  (ORD-1001)
------------------------------->

Partition 1:
-------------------------------
OrderConfirmed  (ORD-1002)
OrderCancelled  (ORD-1002)
------------------------------->
```

If we use `orderId` as the message key, notification events corresponding to the same order can be routed to the same partition, provided the partitioning strategy remains consistent.

For our generalized notification system, we might instead use `userId` as the partition key if ordering is required for notifications belonging to an individual user.

The partition key should be chosen based on the actual ordering requirements of the application.

### Why Not Have a Single Partition?

Having a single partition would simplify ordering, but it would limit the parallelism of our consumers.

Within a consumer group, a partition can be assigned to only one consumer at a time.

Consider a topic with three partitions and the following Email Consumer Group:

```text
Partition 0  -----> Email Consumer 1

Partition 1  -----> Email Consumer 2

Partition 2  -----> Email Consumer 3
```

All three consumers can process events in parallel.

If we introduce a fourth consumer, it won't receive a partition assignment until another partition becomes available or an existing consumer leaves the group.

Similarly, our WhatsApp Consumer Group can have its own instances processing the same three partitions independently.

This is how we can scale individual notification channels based on their workload.

### What Happens to Ordering During Retries?

Consider the following scenario:

1. The Email Consumer processes an `OrderConfirmed` event.
2. The email provider call fails, and the corresponding delivery job is scheduled for retry.
3. Meanwhile, the delivery job for the `OrderShipped` event succeeds.
4. After some time, the `OrderConfirmed` notification is successfully retried.

The user might receive the order shipped email before the order confirmation email.

Even though both Kafka events were consumed in the correct order, their actual delivery order was different.

This is because Kafka's ordering guarantees apply to the records within a partition, not necessarily to the completion of asynchronous operations triggered by those records.

If strict delivery ordering is required, we can:

- Process delivery jobs sequentially for a particular business entity and channel.
- Maintain sequence numbers and allow a job to be processed only after its predecessor reaches the required state.
- Block processing of later related events until an earlier failed event has been handled.

However, these approaches can reduce throughput or increase latency.

Not all notifications require strict ordering. For example, a marketing notification and a login alert for the same user can generally be processed independently.

Hence, the ordering guarantees should be based on business requirements rather than being enforced across the entire system.

## Problem 6: What if Consumers Cannot Keep Up with Producers?

Let's consider a festive sale during which our Notification Service starts receiving a large number of requests.

Assume that the producer publishes 10,000 notification events per second, but the Email Consumer Group can consume and persist only 5,000 events per second.

The number of unprocessed events will keep increasing.

This is known as **Consumer Lag**.

Consumer lag is commonly measured as the difference between the latest available offset and the committed offset of a consumer group for a particular partition.

In our example, the backlog would increase by approximately 5,000 events every second while these rates remain constant.

If the Email Consumer Group falls behind, the WhatsApp Consumer Group can still continue processing events at its own pace.

There can be multiple ways to handle increasing consumer lag.

### Increasing Consumer Parallelism

We can add more consumer instances to the consumer group, provided we have enough partitions to utilize them.

If our topic has six partitions and our consumer group has only two consumers, increasing the number of consumers to six might improve throughput.

However, if the actual bottleneck is our database or another downstream dependency, increasing the number of consumers might not help.

### Batch Processing

Instead of performing a separate database operation for every event, consumers can persist multiple delivery jobs in a batch.

This can reduce database round trips and improve throughput.

We should ensure that offsets are committed only after the corresponding records have been successfully persisted.

### Rate Limiting and Backpressure

External notification providers might impose limits on the number of requests that can be made within a given time interval.

For example, assume that our WhatsApp provider allows only 1,000 requests per second, whereas we receive 5,000 WhatsApp delivery jobs per second.

Adding more delivery workers won't solve this problem. It might instead lead to more rate-limiting failures.

We can introduce rate limiting at the delivery worker level to ensure that requests are sent according to the provider's capacity.

If our database or delivery backlog is growing beyond acceptable limits, we can also introduce backpressure by controlling consumption or limiting the rate at which new requests are accepted.

### Prioritizing Notifications

Another consideration in our notification system is that not all notifications have the same priority.

For example:

- OTPs and security alerts are time-sensitive.
- Payment and order notifications are important but might tolerate a small delay.
- Marketing notifications can generally be delayed.

We can introduce separate Kafka topics or delivery queues based on priority.

```text
notification-events-high-priority
notification-events-standard
notification-events-low-priority
```

This allows us to allocate dedicated processing capacity to critical notifications rather than having them wait behind thousands of promotional messages.

### Is Consumer Lag the Only Metric We Need?

In our architecture, the Kafka consumer is responsible for persisting delivery jobs, while separate workers communicate with notification providers.

There might be a scenario where the Kafka consumer lag is almost zero, but thousands of notification jobs are still pending in the database because the external provider is slow.

This means the Kafka events have been consumed, but the actual business operation hasn't been completed.

Hence, we need to monitor both Kafka consumer lag and the delivery job backlog.

## Monitoring and Observability

Now that we have mechanisms to handle failures at different stages, we also need visibility into how our system is performing.

Consider a scenario where users report that order confirmation emails are arriving several minutes late.

How do we identify where the delay is happening?

- Was the event pending in the outbox table?
- Was the Kafka consumer falling behind?
- Was the delivery job waiting to be picked up?
- Was the email provider responding slowly?
- Was the notification being retried?

Monitoring Kafka alone wouldn't provide answers to all these questions.

Some of the important metrics we should monitor are:

| Metric | Significance |
| --- | --- |
| Outbox backlog | Events waiting to be published |
| Age of oldest outbox event | Delays in event publishing |
| Producer failure rate | Failures while publishing to Kafka |
| Consumer lag | Events waiting to be consumed |
| Consumer processing latency | Time taken to process Kafka events |
| Pending delivery jobs | Notifications waiting to be sent |
| Age of oldest delivery job | Delays in notification delivery |
| Provider API latency | Time taken by external providers |
| Retry count | Repeated processing or delivery failures |
| DLQ message count | Notifications requiring investigation |
| Notification success rate | Overall health of notification delivery |
| End-to-end latency | Time from accepting a request to provider acceptance or confirmed delivery |

We can also use a correlation ID or trace ID to track a notification request across different components of our system.

For example:

```text
Notification ID: NOT-1001

10:00:00.000  Notification request accepted
10:00:00.020  Database transaction committed
10:00:00.100  Event published to Kafka
10:00:00.300  Event consumed by Email Consumer
10:00:00.350  Email delivery job created
10:00:01.000  Email provider called
10:00:02.000  Email accepted by provider
```

Using distributed tracing, structured logs and metrics, we can identify which component is contributing to the overall latency.

We should also distinguish between a notification being accepted by the provider and being delivered to the recipient.

Where providers support delivery receipts or webhooks, we can use those to track the actual delivery status.

## Putting Everything Together

Let's revisit the architecture of our notification system after incorporating the mechanisms discussed above.

```text
       Order / Payment / Account / Marketing
                        |
                        v
                Notification Service
                        |
                        v
                Database Transaction
                        |
                +-------+-------+
                |               |
                v               v
          Notifications      Outbox Table
                                |
                                v
                         Event Publisher
                                |
                                v
                              Kafka
                       notification-events
                                |
          +-----------+---------+---------+
          |           |                   |
          v           v                   v
        Email      WhatsApp              SMS
      Consumer     Consumer            Consumer
          |           |                   |
          +-----------+-------------------+
                      |
                      v
            Notification Delivery Store
                      |
          +-----------+-------------------+
          |           |                   |
          v           v                   v
        Email      WhatsApp              SMS
        Worker      Worker              Worker
          |           |                   |
          v           v                   v
        Email      WhatsApp              SMS
      Provider     Provider            Provider

        Failed Delivery Jobs
                  |
                  v
         Retry / Backoff / DLQ
```

Let's summarize the important design decisions we have made in our system.

| Problem | Approach |
| --- | --- |
| Database update succeeds but event publishing fails | Transactional Outbox Pattern |
| Producer fails while publishing | Acknowledgements, replication and retries |
| Producer retry results in duplicate records | Idempotent producer |
| Same event is consumed multiple times | Unique event IDs and idempotent consumers |
| Duplicate notification delivery jobs | Database unique constraints |
| External provider call is retried | Provider-supported idempotency keys |
| Temporary provider failures | Bounded retries and exponential backoff |
| Prolonged provider failures | Circuit breaker |
| Events cannot be processed successfully | Dead Letter Queue |
| Related events are processed out of order | Appropriate partition keys and delivery sequencing |
| Consumers cannot keep up with producers | Parallelism, batching and backpressure |
| Important notifications get delayed | Priority-based processing |
| Failures are difficult to investigate | Metrics, structured logging and distributed tracing |

Each of these mechanisms solves a different problem in our system. Using one of them doesn't eliminate the need for the others.

## Conclusion

Event-driven architecture helps us build loosely coupled and scalable distributed systems. However, it also introduces challenges around event delivery, duplicate processing, ordering and failure recovery.

Kafka provides mechanisms such as replication, producer acknowledgements, partitioning, consumer groups and transactional processing. But when our system interacts with databases and external services, we need to account for failures that occur outside Kafka as well.

As we saw in our notification system, successfully publishing an event to Kafka doesn't necessarily mean that the notification has been delivered to the user.

We need to understand the complete lifecycle of an event, identify the different failure scenarios and design appropriate recovery mechanisms for each of them.

Rather than designing our system assuming that every operation will succeed exactly once, we should design it assuming that services can fail, events can be delivered multiple times and downstream systems might not always be available.

A reliable event-driven system is not one where failures never occur, but one that can recover from failures without producing incorrect business outcomes.
