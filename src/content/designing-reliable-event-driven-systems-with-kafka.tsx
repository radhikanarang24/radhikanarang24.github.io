import { SiteImage } from "../components/SiteImage";
import { DiagramFallback } from "../components/DiagramFallback";
import { siteUrl } from "../lib/paths";

export function ArticleContent() {
  return (
  <section aria-labelledby={"title-designing-reliable-event-driven-systems-with-kafka"} className={"reading-page"} data-reading={"designing-reliable-event-driven-systems-with-kafka"}>
    <div className={"article-crumb"}>
      <a href={siteUrl("#about")}>{"Home"}</a>
      <span>{"/"}</span>
      <a href={siteUrl("#writing")}>{"Writing"}</a>
      <span>{"/"}</span>
      <span>{"Designing Reliable Event-Driven Systems with Kafka"}</span>
    </div>
    <article className={"reading-content"}>
      <header className={"reading-header"}>
        <div className={"label"}>
          {"Distributed Systems"}
        </div>
        <h1 id={"title-designing-reliable-event-driven-systems-with-kafka"}>{"Designing Reliable Event-Driven Systems with Kafka"}</h1>
        <p className={"article-meta"}>{"Radhika "}<span>{"·"}</span>{" Updated Dec 1, 2026"}</p>
      </header>
      <div className={"reading-cover article-cover"}>
        <DiagramFallback className="cover-fallback" kind="events" />
        <SiteImage alt={"Event-driven systems with Kafka"} className={"original-cover loaded"} decoding={"async"} loading={"eager"} src={siteUrl("assets/images/covers/designing-reliable-event-driven-systems-with-kafka.webp")} />
      </div>
      <nav aria-label={"In this article"} className={"article-toc"} hidden>
        <strong>{"In this article"}</strong>
        <ul>
          <li><a href={"#designing-reliable-event-driven-systems-with-kafka--understanding-the-architecture"}>{"Understanding the Architecture"}</a></li>
          <li><a href={"#designing-reliable-event-driven-systems-with-kafka--problem-1-what-if-the-service-crashes-after-saving-data-but-before-publishing-an-event"}>{"Problem 1: What if the Service Crashes After Saving Data but Before Publishing an Event?"}</a></li>
          <li><a href={"#designing-reliable-event-driven-systems-with-kafka--problem-2-what-if-kafka-or-the-producer-fails"}>{"Problem 2: What if Kafka or the Producer Fails?"}</a></li>
          <li><a href={"#designing-reliable-event-driven-systems-with-kafka--problem-3-what-if-a-consumer-processes-an-event-but-crashes-before-committing-the-offset"}>{"Problem 3: What if a Consumer Processes an Event but Crashes Before Committing the Offset?"}</a></li>
          <li><a href={"#designing-reliable-event-driven-systems-with-kafka--making-consumers-idempotent"}>{"Making Consumers Idempotent"}</a></li>
          <li><a href={"#designing-reliable-event-driven-systems-with-kafka--problem-4-what-if-a-consumer-or-delivery-worker-cannot-process-an-event"}>{"Problem 4: What if a Consumer or Delivery Worker Cannot Process an Event?"}</a></li>
          <li><a href={"#designing-reliable-event-driven-systems-with-kafka--problem-5-how-do-we-maintain-the-ordering-of-events"}>{"Problem 5: How Do We Maintain the Ordering of Events?"}</a></li>
          <li><a href={"#designing-reliable-event-driven-systems-with-kafka--problem-6-what-if-consumers-cannot-keep-up-with-producers"}>{"Problem 6: What if Consumers Cannot Keep Up with Producers?"}</a></li>
          <li><a href={"#designing-reliable-event-driven-systems-with-kafka--monitoring-and-observability"}>{"Monitoring and Observability"}</a></li>
          <li><a href={"#designing-reliable-event-driven-systems-with-kafka--putting-everything-together"}>{"Putting Everything Together"}</a></li>
          <li><a href={"#designing-reliable-event-driven-systems-with-kafka--conclusion"}>{"Conclusion"}</a></li>
        </ul>
      </nav>
      <div className={"article-body"}>
        <p>{"Event-driven architecture is commonly used in distributed systems where multiple services need to communicate without being tightly coupled to each other. Instead of making synchronous API calls between services, a service can publish events that other services can consume and process asynchronously."}</p>
        <p>{"Apache Kafka is widely used for building such systems."}</p>
        <p>{"Let's understand this with the help of a notification system."}</p>
        <p>{"Consider an application where multiple services need to send notifications to users:"}</p>
        <ul>
          <li>{"Order Service: Order confirmations, shipment updates and cancellations."}</li>
          <li>{"Payment Service: Successful payments and refund notifications."}</li>
          <li>{"Account Service: Login alerts and password change notifications."}</li>
          <li>{"Marketing Service: Promotional offers and campaigns."}</li>
        </ul>
        <p>{"These notifications can be sent to users through different channels such as Email, WhatsApp, and SMS Notifications, depending on their preferences."}</p>
        <p>{"One way to design this system would be to have a centralized Notification Service that makes synchronous API calls to the respective notification providers."}</p>
        <p>{"But what if the WhatsApp API is temporarily unavailable? Should it affect the delivery of emails? What happens when the system receives thousands of notification requests during a festive sale?"}</p>
        <p>{"We wouldn't want the calling services to wait until all the notifications have been delivered."}</p>
        <p>{"This is where Kafka comes into the picture."}</p>
        <p>{"However, introducing Kafka into our system doesn't automatically make it reliable. We still need to handle scenarios where events might be lost, processed multiple times or processed out of order."}</p>
        <p>{"In this article, let's look at how we can design a reliable event-driven system and handle failures at different stages of event processing."}</p>
        <h2 id={"designing-reliable-event-driven-systems-with-kafka--understanding-the-architecture"}>{"Understanding the Architecture"}</h2>
        <p>{"Let's first understand how our notification system would work."}</p>
        <ol>
          <li>{"Different services send notification requests to the Notification Service."}</li>
          <li>{"The Notification Service validates the request, determines the applicable notification channels and persists the request in its database."}</li>
          <li>{"It publishes a "}<code>{"NotificationRequested"}</code>{" event to Kafka through a producer."}</li>
          <li>{"Different consumers consume the event and process notifications for their respective channels."}</li>
          <li>{"Each consumer communicates with an external notification provider to deliver the notification."}</li>
        </ol>
        <p>{"A simplified architecture of our system would look like this:"}</p>
        <pre><code className={"language-text"}>{"  Order Service   Payment Service   Account Service\n       |                |                 |\n       +----------------+-----------------+\n                        |\n                        v\n               Notification Service\n                  (Kafka Producer)\n                        |\n                        v\n                      Kafka\n              notification-events\n                        |\n          +-------------+-------------+\n          |             |             |\n          v             v             v\n        Email        WhatsApp        SMS\n       Consumer      Consumer      Consumer\n          |             |             |\n          v             v             v\n        Email        WhatsApp        SMS\n       Provider      Provider      Provider\n"}</code></pre>
        <p>{"Each notification channel will have its own consumer group."}</p>
        <div className={"table-scroll"}>
          <table>
            <thead>
              <tr>
                <th>{"Consumer Group"}</th>
                <th>{"Responsibility"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{"email-consumer-group"}</td>
                <td>{"Sending emails"}</td>
              </tr>
              <tr>
                <td>{"whatsapp-consumer-group"}</td>
                <td>{"Sending WhatsApp messages"}</td>
              </tr>
              <tr>
                <td>{"sms-consumer-group"}</td>
                <td>{"Sending text messages"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>{"Since these consumers belong to different consumer groups, each group can independently consume the same event and determine whether the notification needs to be sent through its channel."}</p>
        <p>{"If the WhatsApp provider is unavailable, it doesn't necessarily affect the processing of email or SMS notifications."}</p>
        <p>{"Similarly, if we want to introduce another notification channel in the future, we can introduce a new consumer group without changing how the producer publishes events, provided the existing event contract supports it."}</p>
        <p>{"This helps us achieve loose coupling and allows different components of our system to scale independently."}</p>
        <p>{"Now, let's look at some of the problems that can occur in this architecture and how we can handle them."}</p>
        <h2 id={"designing-reliable-event-driven-systems-with-kafka--problem-1-what-if-the-service-crashes-after-saving-data-but-before-publishing-an-event"}>{"Problem 1: What if the Service Crashes After Saving Data but Before Publishing an Event?"}</h2>
        <p>{"Consider the following implementation in our Notification Service:"}</p>
        <pre><code className={"language-java"}>{"public void createNotification(Notification notification) {\n\n    notificationRepository.save(notification);\n\n    kafkaTemplate.send(\n        \"notification-events\",\n        notification.getUserId(),\n        new NotificationRequestedEvent(notification)\n    );\n}\n"}</code></pre>
        <p>{"There are two operations happening here:"}</p>
        <ol>
          <li>{"Saving the notification request in the database."}</li>
          <li>{"Publishing the corresponding event to Kafka."}</li>
        </ol>
        <p>{"There might be a case where the database operation succeeds, but the application crashes before publishing the event to Kafka."}</p>
        <p>{"The notification request exists in our database, but none of the consumers are aware of it. As a result, the notification will never be delivered unless we have a recovery mechanism in place."}</p>
        <p>{"The reverse scenario is also possible in certain implementations. If the event is published before the database transaction commits and the transaction subsequently fails, consumers might process a notification request that doesn't exist in our database."}</p>
        <p>{"This problem is known as the "}<strong>{"Dual Write Problem"}</strong>{"."}</p>
        <h3 id={"designing-reliable-event-driven-systems-with-kafka--transactional-outbox-pattern"}>{"Transactional Outbox Pattern"}</h3>
        <p>{"One way to solve this problem is by using the Transactional Outbox Pattern."}</p>
        <p>{"Instead of directly publishing the event to Kafka, we will save the event in another table called the "}<code>{"outbox"}</code>{" table. Both the notification request and its corresponding event will be persisted as part of the same database transaction."}</p>
        <pre><code className={"language-text"}>{"         Database Transaction\n                  |\n          +-------+-------+\n          |               |\n          v               v\n   Save Notification   Save Event\n                        in Outbox\n          |               |\n          +-------+-------+\n                  |\n                  v\n           Commit Transaction\n"}</code></pre>
        <p>{"Our outbox table might look something like this:"}</p>
        <div className={"table-scroll"}>
          <table>
            <thead>
              <tr>
                <th>{"event_id"}</th>
                <th>{"notification_id"}</th>
                <th>{"event_type"}</th>
                <th>{"status"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{"EVT-101"}</td>
                <td>{"NOT-1001"}</td>
                <td>{"NotificationRequested"}</td>
                <td>{"NEW"}</td>
              </tr>
              <tr>
                <td>{"EVT-102"}</td>
                <td>{"NOT-1002"}</td>
                <td>{"NotificationRequested"}</td>
                <td>{"NEW"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>{"We can implement this as follows:"}</p>
        <pre><code className={"language-java"}>{"@Transactional\npublic void createNotification(Notification notification) {\n\n    notificationRepository.save(notification);\n\n    OutboxEvent event =\n        new OutboxEvent(\n            UUID.randomUUID().toString(),\n            notification.getId(),\n            \"NotificationRequested\",\n            serialize(notification)\n        );\n\n    outboxRepository.save(event);\n}\n"}</code></pre>
        <p>{"Since both operations are performed within the same database transaction, either both records will be persisted or neither of them will be."}</p>
        <p>{"Now, we need a separate process that reads unpublished events from the outbox table and publishes them to Kafka."}</p>
        <pre><code className={"language-text"}>{"          Notification Service\n                   |\n                   v\n           Database Transaction\n                   |\n           +-------+-------+\n           |               |\n           v               v\n     Notifications     Outbox Table\n                           |\n                           v\n                    Event Publisher\n                           |\n                           v\n                         Kafka\n"}</code></pre>
        <p>{"The Event Publisher marks an outbox record as published only after receiving a successful acknowledgement from Kafka."}</p>
        <p>{"Even if the Notification Service crashes after committing the database transaction, the event will still be available in the outbox table. The publisher can pick it up and publish it to Kafka once it recovers."}</p>
        <h3 id={"designing-reliable-event-driven-systems-with-kafka--what-if-the-event-publisher-crashes"}>{"What if the Event Publisher Crashes?"}</h3>
        <p>{"Consider another scenario:"}</p>
        <ol>
          <li>{"The Event Publisher reads an event from the outbox table."}</li>
          <li>{"It successfully publishes the event to Kafka."}</li>
          <li>{"It crashes before updating the status of the event in the outbox table."}</li>
          <li>{"After restarting, it reads and publishes the same event again."}</li>
        </ol>
        <p>{"Now, we might have duplicate events in Kafka."}</p>
        <p>{"The Transactional Outbox Pattern ensures that the notification request and its corresponding event are persisted atomically. It doesn't guarantee that the event will be published exactly once."}</p>
        <p>{"We will have to handle duplicate events at the consumer end as well."}</p>
        <h3 id={"designing-reliable-event-driven-systems-with-kafka--change-data-capture-cdc"}>{"Change Data Capture (CDC)"}</h3>
        <p>{"Instead of having a separate process continuously poll the outbox table, we can also use Change Data Capture."}</p>
        <p>{"Tools such as Debezium can capture committed changes from the database transaction log and publish the corresponding outbox events to Kafka."}</p>
        <p>{"This avoids the need for continuously querying the outbox table."}</p>
        <p>{"Both approaches help us ensure that a committed notification request doesn't lose its corresponding event if the application or Kafka is temporarily unavailable."}</p>
        <h2 id={"designing-reliable-event-driven-systems-with-kafka--problem-2-what-if-kafka-or-the-producer-fails"}>{"Problem 2: What if Kafka or the Producer Fails?"}</h2>
        <p>{"Now that we have a mechanism to reliably create events, let's see what can go wrong while publishing them to Kafka."}</p>
        <p>{"When a producer sends a message to Kafka, how does it know whether the message has been successfully written?"}</p>
        <p>{"There might be a network failure, or the Kafka broker might become unavailable while the producer is publishing the event."}</p>
        <p>{"To handle such scenarios, we need to understand Kafka's acknowledgement and retry mechanisms."}</p>
        <h3 id={"designing-reliable-event-driven-systems-with-kafka--kafka-acknowledgements"}>{"Kafka Acknowledgements"}</h3>
        <p>{"Kafka provides different acknowledgement configurations through the "}<code>{"acks"}</code>{" property."}</p>
        <p><strong>{"acks = 0"}</strong></p>
        <ul>
          <li>{"The producer doesn't wait for an acknowledgement from the Kafka broker."}</li>
          <li>{"This reduces the overhead of waiting for a response."}</li>
          <li>{"However, the producer has no confirmation that the message has been successfully received by Kafka."}</li>
        </ul>
        <p><strong>{"acks = 1"}</strong></p>
        <ul>
          <li>{"The producer receives an acknowledgement once the leader broker writes the message to its local log."}</li>
          <li>{"It doesn't wait for the message to be replicated to the follower brokers."}</li>
          <li>{"If the leader fails before replication takes place, the message might be lost."}</li>
        </ul>
        <p><strong>{"acks = all"}</strong></p>
        <ul>
          <li>{"The leader waits for all the current in-sync replicas to acknowledge the write."}</li>
          <li>{"This provides stronger durability guarantees compared to the previous configurations."}</li>
        </ul>
        <p>{"For important notifications such as payment confirmations or security alerts, we would generally prefer "}<code>{"acks=all"}</code>{"."}</p>
        <p>{"In addition to this, we can configure "}<code>{"min.insync.replicas"}</code>{" to ensure that a minimum number of in-sync replicas are available before a write is accepted."}</p>
        <p>{"For example, consider the following configuration:"}</p>
        <pre><code className={"language-properties"}>{"acks=all\nmin.insync.replicas=2\n"}</code></pre>
        <p>{"If our topic has a replication factor of 3, a write requires at least two replicas to be in sync. If fewer than two replicas are in sync, Kafka will reject the write instead of accepting it with reduced durability."}</p>
        <h3 id={"designing-reliable-event-driven-systems-with-kafka--handling-duplicate-messages-during-producer-retries"}>{"Handling Duplicate Messages During Producer Retries"}</h3>
        <p>{"Consider the following scenario:"}</p>
        <ol>
          <li>{"The producer sends a notification event to Kafka."}</li>
          <li>{"Kafka successfully writes the event."}</li>
          <li>{"Due to a network failure, the acknowledgement doesn't reach the producer."}</li>
          <li>{"The producer retries publishing the event."}</li>
        </ol>
        <p>{"Without an appropriate mechanism, we might end up with two copies of the same event in Kafka."}</p>
        <p>{"Kafka supports idempotent producers to handle duplicate writes caused by producer retries."}</p>
        <p>{"We can enable this using:"}</p>
        <pre><code className={"language-properties"}>{"enable.idempotence=true\nacks=all\n"}</code></pre>
        <p>{"Kafka uses producer identifiers and sequence numbers to identify duplicate writes within the supported producer session."}</p>
        <p>{"However, we should understand that producer idempotency doesn't eliminate all possible duplicate business events."}</p>
        <p>{"For example, if our Event Publisher reads the same outbox record after restarting and publishes it again as a new send operation, Kafka's producer idempotency alone might not prevent the duplicate."}</p>
        <p>{"Hence, we should associate a unique event ID with every event and retain the same ID whenever that event is republished."}</p>
        <h2 id={"designing-reliable-event-driven-systems-with-kafka--problem-3-what-if-a-consumer-processes-an-event-but-crashes-before-committing-the-offset"}>{"Problem 3: What if a Consumer Processes an Event but Crashes Before Committing the Offset?"}</h2>
        <p>{"Let's consider the Email Consumer in our notification system."}</p>
        <p>{"The consumer receives a "}<code>{"NotificationRequested"}</code>{" event, sends an email to the user and then commits its Kafka offset."}</p>
        <p>{"What if the consumer crashes after successfully sending the email but before committing the offset?"}</p>
        <p>{"When the consumer restarts, it might consume the same event again. As a result, the user might receive the same email twice."}</p>
        <p>{"To understand how we can handle this scenario, let's first understand the different delivery semantics."}</p>
        <h3 id={"designing-reliable-event-driven-systems-with-kafka--at-most-once-delivery"}>{"At-Most-Once Delivery"}</h3>
        <p>{"In this approach, the consumer commits the offset before processing the event."}</p>
        <pre><code className={"language-text"}>{"       Receive Event\n             |\n             v\n       Commit Offset\n             |\n             v\n       Process Event\n"}</code></pre>
        <p>{"If the consumer crashes after committing the offset but before sending the notification, the event won't normally be consumed again by that consumer group."}</p>
        <p>{"Hence, the user might never receive the notification."}</p>
        <p>{"In this approach, an event might be processed once or not processed at all."}</p>
        <h3 id={"designing-reliable-event-driven-systems-with-kafka--at-least-once-delivery"}>{"At-Least-Once Delivery"}</h3>
        <p>{"Here, the consumer processes the event first and commits the offset only after processing it successfully."}</p>
        <pre><code className={"language-text"}>{"       Receive Event\n             |\n             v\n       Process Event\n             |\n             v\n       Commit Offset\n"}</code></pre>
        <p>{"If the consumer crashes after processing the event but before committing the offset, the event might be consumed again."}</p>
        <p>{"This reduces the possibility of losing unprocessed events, but introduces the possibility of duplicate processing."}</p>
        <p>{"For our notification system, at-least-once delivery combined with idempotent processing would be a practical approach."}</p>
        <h3 id={"designing-reliable-event-driven-systems-with-kafka--exactly-once-processing"}>{"Exactly-Once Processing"}</h3>
        <p>{"Kafka also supports transactional processing for workflows where a consumer reads events from a Kafka topic, processes them and publishes the resulting events to another Kafka topic."}</p>
        <p>{"The output events and the consumed offsets can be committed as part of the same Kafka transaction."}</p>
        <p>{"However, this guarantee doesn't automatically extend to external systems such as databases, email providers or WhatsApp APIs."}</p>
        <p>{"In our notification system, sending an email and committing the Kafka offset are two separate operations."}</p>
        <p>{"Kafka cannot roll back an email that has already been sent if the offset commit fails."}</p>
        <p>{"So how do we handle this?"}</p>
        <h2 id={"designing-reliable-event-driven-systems-with-kafka--making-consumers-idempotent"}>{"Making Consumers Idempotent"}</h2>
        <p>{"Idempotency means that performing the same operation multiple times produces the same intended result as performing it once."}</p>
        <p>{"In our system, we wouldn't want a user to receive multiple copies of the same notification just because the corresponding event was consumed multiple times."}</p>
        <p>{"Consider the following notification event:"}</p>
        <pre><code className={"language-json"}>{"{\n    \"eventId\": \"EVT-101\",\n    \"notificationId\": \"NOT-1001\",\n    \"userId\": \"USR-101\",\n    \"eventType\": \"NotificationRequested\",\n    \"notificationType\": \"ORDER_CONFIRMED\",\n    \"referenceId\": \"ORD-1001\",\n    \"channels\": [\"EMAIL\", \"WHATSAPP\"],\n    \"timestamp\": \"2026-12-01T10:30:00Z\"\n}\n"}</code></pre>
        <p>{"Since this event specifies Email and WhatsApp as the notification channels, both the Email and WhatsApp consumer groups will process it. The SMS consumer group will skip it."}</p>
        <p>{"Now, let's say the Email Consumer receives this event twice."}</p>
        <p>{"One approach would be to maintain a record of processed event IDs. Before sending a notification, the consumer can check whether the corresponding event has already been processed."}</p>
        <p>{"However, there is a problem with this approach."}</p>
        <p>{"If we mark an event as processed before sending the email and the provider call fails, we might lose the notification."}</p>
        <p>{"If we mark it as processed after sending the email and the application crashes before updating the database, we might send the same email again."}</p>
        <p>{"Since sending a notification involves an external API call, we cannot perform both operations within a single database transaction."}</p>
        <h3 id={"designing-reliable-event-driven-systems-with-kafka--using-a-notification-delivery-table"}>{"Using a Notification Delivery Table"}</h3>
        <p>{"Instead of directly sending notifications from the Kafka consumer, we can introduce a notification delivery table."}</p>
        <p>{"Each record in this table represents a notification that needs to be delivered through a particular channel."}</p>
        <div className={"table-scroll"}>
          <table>
            <thead>
              <tr>
                <th>{"notification_id"}</th>
                <th>{"channel"}</th>
                <th>{"status"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{"NOT-1001"}</td>
                <td>{"EMAIL"}</td>
                <td>{"SENT"}</td>
              </tr>
              <tr>
                <td>{"NOT-1001"}</td>
                <td>{"WHATSAPP"}</td>
                <td>{"PENDING"}</td>
              </tr>
              <tr>
                <td>{"NOT-1002"}</td>
                <td>{"SMS"}</td>
                <td>{"FAILED"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>{"We can have a unique constraint on the combination of "}<code>{"notification_id"}</code>{" and "}<code>{"channel"}</code>{"."}</p>
        <p>{"This allows the same notification to be delivered through multiple channels while preventing duplicate delivery jobs for the same channel."}</p>
        <p>{"The consumer flow would now look like this:"}</p>
        <pre><code className={"language-text"}>{"         Consume Kafka Event\n                  |\n                  v\n       Is Channel Applicable?\n            /           \\\n          No             Yes\n          |               |\n          |               v\n          |      Persist Delivery Job\n          |               |\n          +-------+-------+\n                  |\n                  v\n            Commit Offset\n"}</code></pre>
        <p>{"A simplified implementation for the Email Consumer would look like this:"}</p>
        <pre><code className={"language-java"}>{"@Transactional\npublic void processEvent(NotificationRequestedEvent event) {\n\n    if (!event.getChannels().contains(Channel.EMAIL)) {\n        return;\n    }\n\n    deliveryRepository.insertIfAbsent(\n        event.getNotificationId(),\n        Channel.EMAIL,\n        DeliveryStatus.PENDING\n    );\n}\n"}</code></pre>
        <p>{"Here, "}<code>{"insertIfAbsent"}</code>{" represents an atomic database operation backed by the unique constraint."}</p>
        <p>{"For example, in PostgreSQL, this can be implemented using:"}</p>
        <pre><code className={"language-sql"}>{"INSERT INTO notification_delivery\n    (notification_id, channel, status)\nVALUES\n    ('NOT-1001', 'EMAIL', 'PENDING')\nON CONFLICT (notification_id, channel)\nDO NOTHING;\n"}</code></pre>
        <p>{"The Kafka offset will be committed only after the database transaction succeeds."}</p>
        <p>{"Even if the consumer crashes before committing the offset, processing the same event again won't create another delivery job."}</p>
        <p>{"A separate delivery worker will pick up pending jobs, send the notifications and update their status."}</p>
        <h3 id={"designing-reliable-event-driven-systems-with-kafka--does-this-completely-solve-the-duplicate-notification-problem"}>{"Does This Completely Solve the Duplicate Notification Problem?"}</h3>
        <p>{"Not necessarily."}</p>
        <p>{"Consider the following scenario:"}</p>
        <ol>
          <li>{"The delivery worker picks up a pending email notification."}</li>
          <li>{"The email provider successfully accepts the notification."}</li>
          <li>{"The delivery worker crashes before updating the status to "}<code>{"SENT"}</code>{"."}</li>
          <li>{"Another worker retries the notification after recovery."}</li>
        </ol>
        <p>{"The user might still receive two emails."}</p>
        <p>{"If the notification provider supports idempotency keys, we can use a combination of notification ID and channel as the idempotency key."}</p>
        <pre><code className={"language-text"}>{"NOT-1001:EMAIL\n"}</code></pre>
        <p>{"Whenever the worker retries the same notification, it will send the same idempotency key to the provider."}</p>
        <p>{"The provider can identify that the request has already been processed and avoid performing the operation again."}</p>
        <p>{"We also need to ensure that multiple delivery workers don't pick up the same pending job concurrently. This can be handled using atomic status transitions, database locking or a lease-based mechanism."}</p>
        <p>{"If the external provider doesn't support idempotency or reliable request-status lookup, it might not be possible to completely eliminate duplicate notifications."}</p>
        <p>{"This is an important consideration when designing event-driven systems that interact with external services."}</p>
        <h2 id={"designing-reliable-event-driven-systems-with-kafka--problem-4-what-if-a-consumer-or-delivery-worker-cannot-process-an-event"}>{"Problem 4: What if a Consumer or Delivery Worker Cannot Process an Event?"}</h2>
        <p>{"There can be multiple reasons why a notification cannot be processed successfully:"}</p>
        <ul>
          <li>{"The notification provider is temporarily unavailable."}</li>
          <li>{"The provider API is timing out."}</li>
          <li>{"The provider has rate-limited our requests."}</li>
          <li>{"The notification template is invalid."}</li>
          <li>{"The recipient's contact information is invalid."}</li>
          <li>{"The database is temporarily unavailable."}</li>
        </ul>
        <p>{"Should we handle all these failures in the same way?"}</p>
        <p>{"For example, if the WhatsApp provider is temporarily unavailable, retrying the request after some time might help."}</p>
        <p>{"However, if the recipient's phone number is invalid, retrying the same request multiple times wouldn't solve the problem."}</p>
        <p>{"We can broadly categorize these failures into:"}</p>
        <div className={"table-scroll"}>
          <table>
            <thead>
              <tr>
                <th>{"Failure Type"}</th>
                <th>{"Examples"}</th>
                <th>{"Handling"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{"Transient"}</td>
                <td>{"Network timeout, temporary unavailability"}</td>
                <td>{"Retry"}</td>
              </tr>
              <tr>
                <td>{"Rate limiting"}</td>
                <td>{"Provider returns HTTP 429"}</td>
                <td>{"Retry based on provider limits"}</td>
              </tr>
              <tr>
                <td>{"Permanent"}</td>
                <td>{"Invalid phone number, malformed payload"}</td>
                <td>{"Mark as failed"}</td>
              </tr>
              <tr>
                <td>{"Unknown"}</td>
                <td>{"Unexpected application exception"}</td>
                <td>{"Limited retries and investigation"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3 id={"designing-reliable-event-driven-systems-with-kafka--retry-mechanism"}>{"Retry Mechanism"}</h3>
        <p>{"For transient failures, we can retry the operation."}</p>
        <p>{"However, continuously retrying a failed request can put additional load on an already unhealthy service."}</p>
        <p>{"Consider a scenario where the WhatsApp provider is unavailable for 10 minutes and thousands of notification requests are continuously being retried."}</p>
        <p>{"Instead of retrying immediately, we can use exponential backoff."}</p>
        <div className={"table-scroll"}>
          <table>
            <thead>
              <tr>
                <th>{"Retry Attempt"}</th>
                <th>{"Delay"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{"1"}</td>
                <td>{"1 second"}</td>
              </tr>
              <tr>
                <td>{"2"}</td>
                <td>{"2 seconds"}</td>
              </tr>
              <tr>
                <td>{"3"}</td>
                <td>{"4 seconds"}</td>
              </tr>
              <tr>
                <td>{"4"}</td>
                <td>{"8 seconds"}</td>
              </tr>
              <tr>
                <td>{"5"}</td>
                <td>{"16 seconds"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>{"We can also introduce jitter, which adds randomness to the retry delay so that all the workers don't retry at the same time."}</p>
        <p>{"For rate-limiting failures, we should also respect the "}<code>{"Retry-After"}</code>{" header if provided by the external service."}</p>
        <p>{"Apart from the retry count, we can maintain a "}<code>{"next_retry_at"}</code>{" column in our notification delivery table."}</p>
        <p>{"This allows workers to pick up failed notification jobs only when they are eligible for retry."}</p>
        <p>{"For prolonged provider outages, a circuit breaker can also help prevent repeated calls to an unavailable service."}</p>
        <h3 id={"designing-reliable-event-driven-systems-with-kafka--dead-letter-queue-dlq"}>{"Dead Letter Queue (DLQ)"}</h3>
        <p>{"There might be a case where an event cannot be processed even after the configured number of retry attempts."}</p>
        <p>{"Instead of indefinitely retrying such events, we can move them to a separate topic called the Dead Letter Queue."}</p>
        <p>{"For our system, we can have separate DLQ topics for different notification channels."}</p>
        <pre><code className={"language-text"}>{"email-notification-dlq\nwhatsapp-notification-dlq\nsms-notification-dlq\n"}</code></pre>
        <p>{"For example:"}</p>
        <pre><code className={"language-text"}>{"          WhatsApp Delivery Job\n                    |\n                    v\n             Send Notification\n                    |\n                  Failed\n                    |\n                    v\n             Retry with Backoff\n                    |\n          Retry Attempts Exhausted\n                    |\n                    v\n         whatsapp-notification-dlq\n"}</code></pre>
        <p>{"A DLQ event should contain sufficient information to investigate the failure:"}</p>
        <ul>
          <li>{"Original event payload or a reference to it."}</li>
          <li>{"Event ID and notification ID."}</li>
          <li>{"Notification channel."}</li>
          <li>{"Original Kafka topic, partition and offset, if available."}</li>
          <li>{"Reason for failure."}</li>
          <li>{"Number of retry attempts."}</li>
          <li>{"Timestamp of failure."}</li>
        </ul>
        <p>{"Sensitive information should be masked or excluded wherever possible."}</p>
        <p>{"Once the underlying issue is resolved, we can replay the failed notifications."}</p>
        <p>{"For example, if a notification template was incorrectly configured, we can fix the template and reprocess the corresponding failed delivery jobs."}</p>
        <p>{"However, while replaying notifications, we should check whether:"}</p>
        <ul>
          <li>{"The notification has already been delivered."}</li>
          <li>{"The notification is still relevant."}</li>
          <li>{"The notification has expired."}</li>
        </ul>
        <p>{"There is no point in sending a one-time password several hours after it was generated."}</p>
        <p>{"Also, since our delivery worker processes persisted jobs independently of Kafka, retrying a provider call doesn't require us to consume the original Kafka event again."}</p>
        <p>{"If we publish failed delivery jobs to a Kafka DLQ, we can use an outbox mechanism to reliably persist the failure state and its corresponding DLQ event."}</p>
        <h2 id={"designing-reliable-event-driven-systems-with-kafka--problem-5-how-do-we-maintain-the-ordering-of-events"}>{"Problem 5: How Do We Maintain the Ordering of Events?"}</h2>
        <p>{"Consider the following notifications for an order:"}</p>
        <pre><code className={"language-text"}>{"Order Confirmed\nOrder Shipped\nOrder Delivered\n"}</code></pre>
        <p>{"Ideally, we wouldn't want the user to receive an order delivered notification before receiving the order shipped notification."}</p>
        <p>{"Since we have multiple consumers processing events concurrently, how do we ensure that the events are processed in the required order?"}</p>
        <h3 id={"designing-reliable-event-driven-systems-with-kafka--partitioning-in-kafka"}>{"Partitioning in Kafka"}</h3>
        <p>{"A Kafka topic can be divided into multiple partitions."}</p>
        <p>{"Kafka guarantees the ordering of records within a partition, but not across different partitions of a topic."}</p>
        <p>{"For example:"}</p>
        <pre><code className={"language-text"}>{"notification-events\n\nPartition 0:\n-------------------------------\nOrderConfirmed  (ORD-1001)\nOrderShipped    (ORD-1001)\nOrderDelivered  (ORD-1001)\n------------------------------->\n\nPartition 1:\n-------------------------------\nOrderConfirmed  (ORD-1002)\nOrderCancelled  (ORD-1002)\n------------------------------->\n"}</code></pre>
        <p>{"If we use "}<code>{"orderId"}</code>{" as the message key, notification events corresponding to the same order can be routed to the same partition, provided the partitioning strategy remains consistent."}</p>
        <p>{"For our generalized notification system, we might instead use "}<code>{"userId"}</code>{" as the partition key if ordering is required for notifications belonging to an individual user."}</p>
        <p>{"The partition key should be chosen based on the actual ordering requirements of the application."}</p>
        <h3 id={"designing-reliable-event-driven-systems-with-kafka--why-not-have-a-single-partition"}>{"Why Not Have a Single Partition?"}</h3>
        <p>{"Having a single partition would simplify ordering, but it would limit the parallelism of our consumers."}</p>
        <p>{"Within a consumer group, a partition can be assigned to only one consumer at a time."}</p>
        <p>{"Consider a topic with three partitions and the following Email Consumer Group:"}</p>
        <pre><code className={"language-text"}>{"Partition 0  -----> Email Consumer 1\n\nPartition 1  -----> Email Consumer 2\n\nPartition 2  -----> Email Consumer 3\n"}</code></pre>
        <p>{"All three consumers can process events in parallel."}</p>
        <p>{"If we introduce a fourth consumer, it won't receive a partition assignment until another partition becomes available or an existing consumer leaves the group."}</p>
        <p>{"Similarly, our WhatsApp Consumer Group can have its own instances processing the same three partitions independently."}</p>
        <p>{"This is how we can scale individual notification channels based on their workload."}</p>
        <h3 id={"designing-reliable-event-driven-systems-with-kafka--what-happens-to-ordering-during-retries"}>{"What Happens to Ordering During Retries?"}</h3>
        <p>{"Consider the following scenario:"}</p>
        <ol>
          <li>{"The Email Consumer processes an "}<code>{"OrderConfirmed"}</code>{" event."}</li>
          <li>{"The email provider call fails, and the corresponding delivery job is scheduled for retry."}</li>
          <li>{"Meanwhile, the delivery job for the "}<code>{"OrderShipped"}</code>{" event succeeds."}</li>
          <li>{"After some time, the "}<code>{"OrderConfirmed"}</code>{" notification is successfully retried."}</li>
        </ol>
        <p>{"The user might receive the order shipped email before the order confirmation email."}</p>
        <p>{"Even though both Kafka events were consumed in the correct order, their actual delivery order was different."}</p>
        <p>{"This is because Kafka's ordering guarantees apply to the records within a partition, not necessarily to the completion of asynchronous operations triggered by those records."}</p>
        <p>{"If strict delivery ordering is required, we can:"}</p>
        <ul>
          <li>{"Process delivery jobs sequentially for a particular business entity and channel."}</li>
          <li>{"Maintain sequence numbers and allow a job to be processed only after its predecessor reaches the required state."}</li>
          <li>{"Block processing of later related events until an earlier failed event has been handled."}</li>
        </ul>
        <p>{"However, these approaches can reduce throughput or increase latency."}</p>
        <p>{"Not all notifications require strict ordering. For example, a marketing notification and a login alert for the same user can generally be processed independently."}</p>
        <p>{"Hence, the ordering guarantees should be based on business requirements rather than being enforced across the entire system."}</p>
        <h2 id={"designing-reliable-event-driven-systems-with-kafka--problem-6-what-if-consumers-cannot-keep-up-with-producers"}>{"Problem 6: What if Consumers Cannot Keep Up with Producers?"}</h2>
        <p>{"Let's consider a festive sale during which our Notification Service starts receiving a large number of requests."}</p>
        <p>{"Assume that the producer publishes 10,000 notification events per second, but the Email Consumer Group can consume and persist only 5,000 events per second."}</p>
        <p>{"The number of unprocessed events will keep increasing."}</p>
        <p>{"This is known as "}<strong>{"Consumer Lag"}</strong>{"."}</p>
        <p>{"Consumer lag is commonly measured as the difference between the latest available offset and the committed offset of a consumer group for a particular partition."}</p>
        <p>{"In our example, the backlog would increase by approximately 5,000 events every second while these rates remain constant."}</p>
        <p>{"If the Email Consumer Group falls behind, the WhatsApp Consumer Group can still continue processing events at its own pace."}</p>
        <p>{"There can be multiple ways to handle increasing consumer lag."}</p>
        <h3 id={"designing-reliable-event-driven-systems-with-kafka--increasing-consumer-parallelism"}>{"Increasing Consumer Parallelism"}</h3>
        <p>{"We can add more consumer instances to the consumer group, provided we have enough partitions to utilize them."}</p>
        <p>{"If our topic has six partitions and our consumer group has only two consumers, increasing the number of consumers to six might improve throughput."}</p>
        <p>{"However, if the actual bottleneck is our database or another downstream dependency, increasing the number of consumers might not help."}</p>
        <h3 id={"designing-reliable-event-driven-systems-with-kafka--batch-processing"}>{"Batch Processing"}</h3>
        <p>{"Instead of performing a separate database operation for every event, consumers can persist multiple delivery jobs in a batch."}</p>
        <p>{"This can reduce database round trips and improve throughput."}</p>
        <p>{"We should ensure that offsets are committed only after the corresponding records have been successfully persisted."}</p>
        <h3 id={"designing-reliable-event-driven-systems-with-kafka--rate-limiting-and-backpressure"}>{"Rate Limiting and Backpressure"}</h3>
        <p>{"External notification providers might impose limits on the number of requests that can be made within a given time interval."}</p>
        <p>{"For example, assume that our WhatsApp provider allows only 1,000 requests per second, whereas we receive 5,000 WhatsApp delivery jobs per second."}</p>
        <p>{"Adding more delivery workers won't solve this problem. It might instead lead to more rate-limiting failures."}</p>
        <p>{"We can introduce rate limiting at the delivery worker level to ensure that requests are sent according to the provider's capacity."}</p>
        <p>{"If our database or delivery backlog is growing beyond acceptable limits, we can also introduce backpressure by controlling consumption or limiting the rate at which new requests are accepted."}</p>
        <h3 id={"designing-reliable-event-driven-systems-with-kafka--prioritizing-notifications"}>{"Prioritizing Notifications"}</h3>
        <p>{"Another consideration in our notification system is that not all notifications have the same priority."}</p>
        <p>{"For example:"}</p>
        <ul>
          <li>{"OTPs and security alerts are time-sensitive."}</li>
          <li>{"Payment and order notifications are important but might tolerate a small delay."}</li>
          <li>{"Marketing notifications can generally be delayed."}</li>
        </ul>
        <p>{"We can introduce separate Kafka topics or delivery queues based on priority."}</p>
        <pre><code className={"language-text"}>{"notification-events-high-priority\nnotification-events-standard\nnotification-events-low-priority\n"}</code></pre>
        <p>{"This allows us to allocate dedicated processing capacity to critical notifications rather than having them wait behind thousands of promotional messages."}</p>
        <h3 id={"designing-reliable-event-driven-systems-with-kafka--is-consumer-lag-the-only-metric-we-need"}>{"Is Consumer Lag the Only Metric We Need?"}</h3>
        <p>{"In our architecture, the Kafka consumer is responsible for persisting delivery jobs, while separate workers communicate with notification providers."}</p>
        <p>{"There might be a scenario where the Kafka consumer lag is almost zero, but thousands of notification jobs are still pending in the database because the external provider is slow."}</p>
        <p>{"This means the Kafka events have been consumed, but the actual business operation hasn't been completed."}</p>
        <p>{"Hence, we need to monitor both Kafka consumer lag and the delivery job backlog."}</p>
        <h2 id={"designing-reliable-event-driven-systems-with-kafka--monitoring-and-observability"}>{"Monitoring and Observability"}</h2>
        <p>{"Now that we have mechanisms to handle failures at different stages, we also need visibility into how our system is performing."}</p>
        <p>{"Consider a scenario where users report that order confirmation emails are arriving several minutes late."}</p>
        <p>{"How do we identify where the delay is happening?"}</p>
        <ul>
          <li>{"Was the event pending in the outbox table?"}</li>
          <li>{"Was the Kafka consumer falling behind?"}</li>
          <li>{"Was the delivery job waiting to be picked up?"}</li>
          <li>{"Was the email provider responding slowly?"}</li>
          <li>{"Was the notification being retried?"}</li>
        </ul>
        <p>{"Monitoring Kafka alone wouldn't provide answers to all these questions."}</p>
        <p>{"Some of the important metrics we should monitor are:"}</p>
        <div className={"table-scroll"}>
          <table>
            <thead>
              <tr>
                <th>{"Metric"}</th>
                <th>{"Significance"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{"Outbox backlog"}</td>
                <td>{"Events waiting to be published"}</td>
              </tr>
              <tr>
                <td>{"Age of oldest outbox event"}</td>
                <td>{"Delays in event publishing"}</td>
              </tr>
              <tr>
                <td>{"Producer failure rate"}</td>
                <td>{"Failures while publishing to Kafka"}</td>
              </tr>
              <tr>
                <td>{"Consumer lag"}</td>
                <td>{"Events waiting to be consumed"}</td>
              </tr>
              <tr>
                <td>{"Consumer processing latency"}</td>
                <td>{"Time taken to process Kafka events"}</td>
              </tr>
              <tr>
                <td>{"Pending delivery jobs"}</td>
                <td>{"Notifications waiting to be sent"}</td>
              </tr>
              <tr>
                <td>{"Age of oldest delivery job"}</td>
                <td>{"Delays in notification delivery"}</td>
              </tr>
              <tr>
                <td>{"Provider API latency"}</td>
                <td>{"Time taken by external providers"}</td>
              </tr>
              <tr>
                <td>{"Retry count"}</td>
                <td>{"Repeated processing or delivery failures"}</td>
              </tr>
              <tr>
                <td>{"DLQ message count"}</td>
                <td>{"Notifications requiring investigation"}</td>
              </tr>
              <tr>
                <td>{"Notification success rate"}</td>
                <td>{"Overall health of notification delivery"}</td>
              </tr>
              <tr>
                <td>{"End-to-end latency"}</td>
                <td>{"Time from accepting a request to provider acceptance or confirmed delivery"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>{"We can also use a correlation ID or trace ID to track a notification request across different components of our system."}</p>
        <p>{"For example:"}</p>
        <pre><code className={"language-text"}>{"Notification ID: NOT-1001\n\n10:00:00.000  Notification request accepted\n10:00:00.020  Database transaction committed\n10:00:00.100  Event published to Kafka\n10:00:00.300  Event consumed by Email Consumer\n10:00:00.350  Email delivery job created\n10:00:01.000  Email provider called\n10:00:02.000  Email accepted by provider\n"}</code></pre>
        <p>{"Using distributed tracing, structured logs and metrics, we can identify which component is contributing to the overall latency."}</p>
        <p>{"We should also distinguish between a notification being accepted by the provider and being delivered to the recipient."}</p>
        <p>{"Where providers support delivery receipts or webhooks, we can use those to track the actual delivery status."}</p>
        <h2 id={"designing-reliable-event-driven-systems-with-kafka--putting-everything-together"}>{"Putting Everything Together"}</h2>
        <p>{"Let's revisit the architecture of our notification system after incorporating the mechanisms discussed above."}</p>
        <pre><code className={"language-text"}>{"       Order / Payment / Account / Marketing\n                        |\n                        v\n                Notification Service\n                        |\n                        v\n                Database Transaction\n                        |\n                +-------+-------+\n                |               |\n                v               v\n          Notifications      Outbox Table\n                                |\n                                v\n                         Event Publisher\n                                |\n                                v\n                              Kafka\n                       notification-events\n                                |\n          +-----------+---------+---------+\n          |           |                   |\n          v           v                   v\n        Email      WhatsApp              SMS\n      Consumer     Consumer            Consumer\n          |           |                   |\n          +-----------+-------------------+\n                      |\n                      v\n            Notification Delivery Store\n                      |\n          +-----------+-------------------+\n          |           |                   |\n          v           v                   v\n        Email      WhatsApp              SMS\n        Worker      Worker              Worker\n          |           |                   |\n          v           v                   v\n        Email      WhatsApp              SMS\n      Provider     Provider            Provider\n\n        Failed Delivery Jobs\n                  |\n                  v\n         Retry / Backoff / DLQ\n"}</code></pre>
        <p>{"Let's summarize the important design decisions we have made in our system."}</p>
        <div className={"table-scroll"}>
          <table>
            <thead>
              <tr>
                <th>{"Problem"}</th>
                <th>{"Approach"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{"Database update succeeds but event publishing fails"}</td>
                <td>{"Transactional Outbox Pattern"}</td>
              </tr>
              <tr>
                <td>{"Producer fails while publishing"}</td>
                <td>{"Acknowledgements, replication and retries"}</td>
              </tr>
              <tr>
                <td>{"Producer retry results in duplicate records"}</td>
                <td>{"Idempotent producer"}</td>
              </tr>
              <tr>
                <td>{"Same event is consumed multiple times"}</td>
                <td>{"Unique event IDs and idempotent consumers"}</td>
              </tr>
              <tr>
                <td>{"Duplicate notification delivery jobs"}</td>
                <td>{"Database unique constraints"}</td>
              </tr>
              <tr>
                <td>{"External provider call is retried"}</td>
                <td>{"Provider-supported idempotency keys"}</td>
              </tr>
              <tr>
                <td>{"Temporary provider failures"}</td>
                <td>{"Bounded retries and exponential backoff"}</td>
              </tr>
              <tr>
                <td>{"Prolonged provider failures"}</td>
                <td>{"Circuit breaker"}</td>
              </tr>
              <tr>
                <td>{"Events cannot be processed successfully"}</td>
                <td>{"Dead Letter Queue"}</td>
              </tr>
              <tr>
                <td>{"Related events are processed out of order"}</td>
                <td>{"Appropriate partition keys and delivery sequencing"}</td>
              </tr>
              <tr>
                <td>{"Consumers cannot keep up with producers"}</td>
                <td>{"Parallelism, batching and backpressure"}</td>
              </tr>
              <tr>
                <td>{"Important notifications get delayed"}</td>
                <td>{"Priority-based processing"}</td>
              </tr>
              <tr>
                <td>{"Failures are difficult to investigate"}</td>
                <td>{"Metrics, structured logging and distributed tracing"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>{"Each of these mechanisms solves a different problem in our system. Using one of them doesn't eliminate the need for the others."}</p>
        <h2 id={"designing-reliable-event-driven-systems-with-kafka--conclusion"}>{"Conclusion"}</h2>
        <p>{"Event-driven architecture helps us build loosely coupled and scalable distributed systems. However, it also introduces challenges around event delivery, duplicate processing, ordering and failure recovery."}</p>
        <p>{"Kafka provides mechanisms such as replication, producer acknowledgements, partitioning, consumer groups and transactional processing. But when our system interacts with databases and external services, we need to account for failures that occur outside Kafka as well."}</p>
        <p>{"As we saw in our notification system, successfully publishing an event to Kafka doesn't necessarily mean that the notification has been delivered to the user."}</p>
        <p>{"We need to understand the complete lifecycle of an event, identify the different failure scenarios and design appropriate recovery mechanisms for each of them."}</p>
        <p>{"Rather than designing our system assuming that every operation will succeed exactly once, we should design it assuming that services can fail, events can be delivered multiple times and downstream systems might not always be available."}</p>
        <p>{"A reliable event-driven system is not one where failures never occur, but one that can recover from failures without producing incorrect business outcomes."}</p>
      </div>
      <div className={"article-original"}>
        {"Also available on "}
        <a href={"https://radhikanarang.hashnode.dev/designing-reliable-event-driven-systems-with-kafka"} rel={"noopener"} target={"_blank"}>{"Hashnode ↗"}</a>
      </div>
      <a className={"article-back"} href={siteUrl("#writing")}>{"← Back to Writing"}</a>
    </article>
  </section>
  );
}
