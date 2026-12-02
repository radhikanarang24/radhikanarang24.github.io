---
title: "Caching at Scale: Beyond Cache Hits and Misses"
description: "Exploring distributed caching through consistency, invalidation, cache stampedes, hot keys, eviction and failure recovery."
date: "2026-12-01"
dateLabel: "Updated Dec 1, 2026"
category: "Distributed Systems"
cover: "assets/images/covers/caching-at-scale-beyond-cache-hits-and-misses.webp"
coverAlt: "Caching: performance, consistency and scalability"
fallback: "graph"
hashnode: "https://radhikanarang.hashnode.dev/caching-at-scale-beyond-cache-hits-and-misses"
draft: false
order: 1
---

Caching is one of the commonly used techniques to improve the performance and scalability of an application.

Instead of fetching the same data from a database or performing an expensive computation for every incoming request, we can temporarily store the result in a cache and reuse it for subsequent requests.

This helps reduce the load on our downstream systems and allows us to serve requests with lower latency.

Let's consider an online movie streaming platform where users can browse movies and TV shows, view their details and explore trending titles.

Every time a user opens a movie's details page, the application needs to fetch information such as:

- Movie title and description.
- Cast and genre.
- Release date and duration.
- Ratings.
- Posters and thumbnails.

A large number of users might be requesting information about the same set of movies, especially when a popular movie or a new season of a TV show is released.

Should we fetch this information from the database every time a user requests it?

Probably not.

Since movie metadata is read frequently but updated relatively less often, it makes a good candidate for caching.

But what happens when the movie details are updated? What if thousands of users request the same movie immediately after its cached entry expires? What happens if the cache itself becomes unavailable?

While introducing a cache might seem straightforward, managing it in a distributed system introduces a different set of challenges.

In this article, let's understand these challenges and the mechanisms we can use to handle them.

## Understanding the Architecture

Let's start with a simplified architecture of our movie streaming application.

For the scope of this article, we will focus on the movie catalog and discovery experience rather than the actual video streaming functionality.

```text
                    Users
                      |
                      v
              Movie Catalog Service
                      |
                      v
                Movie Database
                      ^
                      |
              Catalog Admin Service
                      ^
                      |
                Administrator
```

The Catalog Admin Service is responsible for adding new movies to the catalog and updating their details.

The Movie Catalog Service fetches the movie information from the underlying database and returns it to the users.

Now, assume that our Movie Catalog Service receives 100,000 requests per second.

A large percentage of these requests might be for the same set of popular movies and TV shows.

Instead of querying the database for every incoming request, we can introduce a cache between the Movie Catalog Service and the Movie Database.

```text
                    Users
                      |
                      v
              Movie Catalog Service
                      |
             +--------+--------+
             |                 |
             v                 v
           Cache          Movie Database
```

Whenever a request is received, the Movie Catalog Service first checks whether the requested movie details are available in the cache.

If the details are available, they can be returned directly from the cache. Otherwise, the service fetches the information from the database and populates the cache before returning the response.

These scenarios are commonly referred to as a **cache hit** and a **cache miss**.

## How Does Caching Improve Performance?

Let's assume that our application receives 100,000 requests per second and has a cache hit ratio of 95%.

| Metric | Value |
| --- | --- |
| Incoming Requests | 100,000/sec |
| Cache Hit Ratio | 95% |
| Requests Served from Cache | 95,000/sec |
| Requests Reaching Database | 5,000/sec |

Instead of handling 100,000 read requests per second, our database now needs to handle around 5,000 read requests per second, assuming each cache miss results in one database request.

Apart from reducing the load on the database, caching can also help improve response times.

Let's assume the following latencies:

| Operation | Latency |
| --- | --- |
| Cache Lookup | 2 ms |
| Database Read | 50 ms |

A large percentage of our requests can now retrieve movie details within a few milliseconds.

However, before introducing caching into our application, we need to decide how data will be populated, updated and removed from the cache.

## Understanding Different Caching Strategies

There are multiple ways in which an application can interact with a cache.

Let's understand some of the commonly used caching strategies.

### 1\. Cache-Aside

In this approach, the application is responsible for reading data from the cache and populating it whenever a cache miss occurs.

```text
              Movie Catalog Service
                        |
                        v
                   Check Cache
                   /         \
              Cache Hit    Cache Miss
                 |             |
                 |             v
                 |       Read Database
                 |             |
                 |             v
                 |       Populate Cache
                 |             |
                 +------+------+
                        |
                        v
                Return Movie Details
```

A simplified implementation might look like this:

```java
public Movie getMovie(String movieId) {

    String cacheKey = "movie:" + movieId;

    Movie movie = cache.get(cacheKey);

    if (movie != null) {
        return movie;
    }

    movie = movieRepository.findById(movieId);

    if (movie != null) {
        cache.set(
            cacheKey,
            movie,
            Duration.ofMinutes(10)
        );
    }

    return movie;
}
```

One advantage of this approach is that only the data that is actually requested gets populated into the cache.

We don't need to load the entire movie catalog into the cache beforehand.

However, the first request for an uncached movie will take longer since it needs to fetch the data from the database.

We also need to explicitly handle cache invalidation whenever the underlying data changes.

Cache-aside is a commonly used approach for read-heavy applications like our movie catalog.

### 2\. Read-Through Cache

In a read-through caching strategy, the application reads data through a cache abstraction.

If the requested data is not available in the cache, the caching layer is responsible for fetching it from the underlying database.

```text
       Movie Catalog Service
                 |
                 v
               Cache
                 |
             Cache Miss
                 |
                 v
           Movie Database
```

Unlike cache-aside, the application doesn't need to explicitly implement the logic for fetching and populating data on a cache miss.

The cache abstraction handles this through a configured data loader or integration with the underlying data store.

### 3\. Write-Through Cache

In this approach, writes are handled through the caching layer, which synchronously updates the underlying database as part of the write operation.

```text
       Catalog Admin Service
                 |
                 v
               Cache
                 |
                 v
           Movie Database
```

The operation is considered successful only after the required updates have been completed.

This helps keep the cache populated with recently updated movie details.

However, the write latency might increase since the operation involves updating both the cache and the database.

We also need to understand how failures between these operations are handled.

Simply updating both the cache and database synchronously doesn't automatically make the two operations atomic.

### 4\. Write-Behind Cache

In this approach, the application writes data to the cache, and the underlying database is updated asynchronously.

```text
       Catalog Admin Service
                 |
                 v
               Cache
                 |
         Asynchronous Write
                 |
                 v
           Movie Database
```

This can help improve write throughput by allowing multiple updates to be batched.

However, what happens if the cache becomes unavailable before the updates are persisted in the database?

We might lose some of the updates.

Hence, this approach requires a reliable mechanism for persisting and recovering pending writes.

For our movie catalog, we would want movie details to be durably stored in the database before acknowledging a successful update.

Since our application is also read-heavy, we can use the database as the source of truth and adopt a cache-aside strategy for the read path.

| Strategy | How Data Is Loaded or Updated | Consideration |
| --- | --- | --- |
| Cache-Aside | Application manages cache misses | Application handles invalidation |
| Read-Through | Cache abstraction loads missing data | Requires a configured data loader |
| Write-Through | Writes synchronously update the backing store | Higher write latency and failure handling |
| Write-Behind | Backing store is updated asynchronously | Durability and consistency challenges |

Now that we have selected a caching strategy, let's understand what can go wrong.

## Problem 1: What if the Data Is Updated in the Database but Not in the Cache?

Consider a movie that is available on our platform.

When a user requests the movie details, they are fetched from the database and populated into the cache.

```text
Cache Key: movie:MOV-101

Movie Details:
    Title: The Last Horizon
    Duration: 120 minutes
    Rating: 8.2
    Version: 1
```

Now, assume that the movie's rating is updated from 8.2 to 8.7.

The Catalog Admin Service updates the underlying database.

```text
Database:
    MOV-101 → Rating: 8.7, Version: 2

Cache:
    MOV-101 → Rating: 8.2, Version: 1
```

The next user requesting the movie details receives the older rating from the cache instead of the updated rating.

This is commonly referred to as a **stale cache problem**.

### Can We Solve This Using TTL?

One approach is to associate an expiration time with every cached entry.

This is known as Time to Live (TTL).

For example:

```java
cache.set(
    "movie:MOV-101",
    movie,
    Duration.ofMinutes(10)
);
```

After 10 minutes, the cached entry expires. The next request fetches the latest movie details from the database and populates the cache again.

But what happens if the movie details are updated immediately after they were cached?

Users might continue receiving outdated information for almost 10 minutes.

Whether this is acceptable depends on the requirements of our application.

For example:

- A slightly outdated movie rating might be acceptable.
- An outdated movie description might not significantly impact the user experience.
- A movie that has been removed from the catalog should stop appearing in search and discovery results within an acceptable period.

TTL provides a mechanism to limit the lifetime of an individual cache entry, but it doesn't guarantee that every user receives the latest data immediately after an update.

### Cache Invalidation

Instead of waiting for the cache entry to expire, we can explicitly invalidate it whenever the corresponding data is updated.

```java
public void updateMovie(Movie movie) {

    movieRepository.update(movie);

    cache.delete(
        "movie:" + movie.getId()
    );
}
```

Once the existing entry is removed from the cache, the next request fetches the updated movie details from the database.

```text
       Update Movie Database
                |
                v
       Invalidate Cache Entry
                |
                v
          Next Read Request
                |
                v
          Fetch Latest Data
                |
                v
           Populate Cache
```

This is a commonly used approach with cache-aside caching.

However, updating the database and invalidating the cache are two separate operations.

What happens if the database update succeeds but the application crashes before invalidating the cache?

The old movie details continue to be served until the cache entry expires or another mechanism invalidates it.

We encountered a similar problem while designing reliable event-driven systems using Kafka.

### Event-Driven Cache Invalidation

Instead of directly coupling the Catalog Admin Service with the caching infrastructure used by the Movie Catalog Service, we can publish a `MovieUpdated` event whenever the movie details are updated.

```text
           Catalog Admin Service
                     |
                     v
            Database Transaction
                     |
              +------+------+
              |             |
              v             v
        Movie Database    Outbox
                            |
                            v
                      Event Publisher
                            |
                            v
                          Kafka
                            |
                            v
                   Cache Invalidation
                        Consumer
                            |
                            v
                     Delete Cache Key
```

We can use the Transactional Outbox Pattern to ensure that the movie metadata update and its corresponding event are persisted atomically.

A separate consumer can then process this event and invalidate the relevant cache entries.

For example:

```json
{
    "eventId": "EVT-101",
    "eventType": "MovieUpdated",
    "movieId": "MOV-101",
    "version": 2
}
```

The Cache Invalidation Consumer can use the movie ID to determine which cache entry needs to be invalidated.

This decouples the Catalog Admin Service from the caching infrastructure used by downstream services.

However, event-driven invalidation is asynchronous.

There might be a period between updating the database and invalidating the cache during which users continue receiving older movie details.

Hence, this approach generally provides eventual consistency rather than immediate consistency.

We should still use an appropriate TTL as a safety mechanism in case invalidation events are delayed or fail to reach their destination.

## Problem 2: Can We Still End Up With Stale Data After Invalidating the Cache?

Let's consider the following scenario.

Initially, the database contains Version 1 of a movie's details, and the corresponding cache entry is not available.

Two requests are being processed concurrently:

- Request A: Fetches the movie details.
- Request B: Updates the movie details.

```text
Request A (Read)             Request B (Write)

Cache Miss
     |
Read Version 1
from Database
     |
     |                       Update Database
     |                       to Version 2
     |                            |
     |                       Invalidate Cache
     |                            |
     v
Populate Cache
with Version 1
```

Even though Request B successfully updates the database and invalidates the cache, Request A populates the cache with the older version after the invalidation operation.

Now we have stale data in the cache again.

This is one of the reasons why cache invalidation is more complicated in a distributed system than it initially appears.

### How Can We Handle This?

There are different approaches depending on the consistency requirements of the application.

### Version-Based Cache Keys

Instead of using a single cache key for a movie, we can include the version of its metadata in the cache key.

```text
movie:MOV-101:v1

movie:MOV-101:v2
```

Whenever the movie details are updated, a new version is created.

The old version is not overwritten.

If a request knows that Version 2 is the current version, it looks for:

```text
movie:MOV-101:v2
```

Even if another request subsequently populates the cache with Version 1, it doesn't overwrite the entry for Version 2.

However, there is another problem here.

How does the Movie Catalog Service know which version is currently available?

We might maintain a separate mapping:

```text
latest-version:MOV-101 → 2
```

This mapping also needs to be kept consistent with the source of truth.

If the mapping itself is stale, the application might continue looking up the older version.

For operations requiring immediate visibility of the latest version, the current version might need to be fetched from a strongly consistent metadata store.

Older cache entries can eventually be removed through expiration or eviction.

### Version Checks During Cache Updates

Another approach is to associate a version with the cached value.

For example:

```json
{
    "movieId": "MOV-101",
    "title": "The Last Horizon",
    "rating": 8.7,
    "version": 2
}
```

Before populating the cache, we can check whether the existing cached entry contains a newer version.

If the incoming value corresponds to Version 1 but the cache already contains Version 2, we shouldn't overwrite it.

However, simply comparing against the existing cached value is not always sufficient.

What happens if the cache entry was deleted during invalidation?

There is no existing value against which we can compare the incoming version.

One approach is to maintain a separate version marker or invalidation generation.

```text
Minimum Valid Version: MOV-101 → 2
```

An attempt to populate Version 1 can then be rejected even if the movie's cached entry is not available.

The version marker and cache update should be checked atomically. Otherwise, we might introduce another race condition between checking the version and writing the value.

In Redis, for example, such conditional operations can be implemented using Lua scripts, provided the involved keys are appropriately colocated when using a cluster.

These mechanisms also require reliable management of version markers and their lifetimes.

The appropriate solution depends on whether our application requires strict freshness guarantees or can tolerate temporarily serving stale data.

## Problem 3: What Happens When Thousands of Requests Encounter a Cache Miss at the Same Time?

Let's assume that a highly anticipated movie has just been released on our platform.

Its details page receives 20,000 requests per second.

As long as the movie details are available in the cache, most requests can be served without accessing the database.

Now, suppose the cache entry expires.

The next incoming request checks the cache, encounters a cache miss and fetches the movie details from the database.

But while this request is still fetching the data, thousands of other requests might also encounter a cache miss.

All of them might independently attempt to fetch the same movie details from the database.

```text
              Popular Movie
           Cache Entry Expires
                    |
       +---------+--+------+---------+
       |         |         |         |
       v         v         v         v
    Request 1 Request 2 Request 3 Request N
       |         |         |         |
       +---------+---------+---------+
                    |
                    v
              Movie Database
```

Instead of having a single database request populate the cache, we now have a large number of requests fetching the same data concurrently.

This can cause a sudden spike in database traffic.

The problem is commonly known as a **cache stampede** or the thundering herd problem.

### Request Coalescing

One way to solve this problem is to allow only one request to fetch a particular cache key from the database.

Other requests for the same key wait for the ongoing operation to complete and reuse its result.

```text
Request 1 ----+
              |
Request 2 ----+----> Single Database Read
              |              |
Request 3 ----+              v
              |        Populate Cache
Request N ----+              |
                             v
                     Return Shared Result
```

This mechanism is also known as single-flight or request coalescing.

A simplified implementation within a Java service instance might look like this:

```java
private final ConcurrentHashMap<
    String, CompletableFuture<Movie>
> inFlightRequests = new ConcurrentHashMap<>();

public Movie getMovie(String movieId) {

    String cacheKey = "movie:" + movieId;

    Movie cached = cache.get(cacheKey);

    if (cached != null) {
        return cached;
    }

    CompletableFuture<Movie> current =
        new CompletableFuture<>();

    CompletableFuture<Movie> existing =
        inFlightRequests.putIfAbsent(
            cacheKey,
            current
        );

    if (existing != null) {
        return existing.join();
    }

    try {
        Movie movie = cache.get(cacheKey);

        if (movie == null) {

            movie = movieRepository.findById(movieId);

            if (movie != null) {
                cache.set(
                    cacheKey,
                    movie,
                    Duration.ofMinutes(10)
                );
            }
        }

        current.complete(movie);

        return movie;

    } catch (RuntimeException ex) {

        current.completeExceptionally(ex);
        throw ex;

    } finally {

        inFlightRequests.remove(
            cacheKey,
            current
        );
    }
}
```

Here, we maintain a map of requests that are currently fetching movie details for a particular cache key.

If another request arrives for the same movie ID, it waits for the existing operation instead of independently querying the database.

The second cache lookup ensures that we don't unnecessarily query the database if another request has already populated the cache.

In a production implementation, waiting requests should have bounded deadlines. We should also limit the number of concurrent database fetches for different keys.

There is another important limitation here.

This mechanism only coordinates requests within a single application instance.

If our Movie Catalog Service has 100 instances, each instance might independently make a request to the database.

Depending on the workload, reducing thousands of requests to around 100 database calls might already be sufficient.

But what if we need to coordinate these requests across multiple application instances?

### Distributed Locking

Before fetching the movie details from the database, an application instance can try to acquire a distributed lock corresponding to the cache key.

```text
Lock Key: lock:movie:MOV-101
```

The instance that successfully acquires the lock fetches the movie details and populates the cache.

Other instances wait for a bounded duration and check whether the cached entry has become available.

```text
       Movie Catalog Service Instances

    Instance A     Instance B     Instance C
         |              |              |
         +--------------+--------------+
                        |
                        v
                Distributed Lock
                        |
                Instance A Acquires
                        |
                        v
                  Movie Database
                        |
                        v
                   Populate Cache
```

However, introducing a distributed lock brings its own set of challenges.

- What happens if the instance holding the lock crashes?
- What happens if the lock expires before the database operation completes?
- Can an older lock owner overwrite the value written by a newer owner?
- How do we ensure that an instance releases only the lock it acquired?

We can associate an expiration time and a unique ownership token with the lock.

For example, Redis supports acquiring a lock using an operation such as:

```text
SET lock:movie:MOV-101 unique-token NX PX 5000
```

The lock is acquired only if the key doesn't already exist, and it automatically expires after the specified duration.

When releasing the lock, we should atomically verify that the ownership token matches before deleting the lock.

However, a lock expiration can still allow multiple instances to perform the same operation.

If correctness depends on preventing stale writes, we might also need version checks or fencing mechanisms.

For our movie catalog, occasional duplicate database reads might be acceptable, provided the database can handle the load.

Hence, distributed locking should be introduced only when simpler mechanisms such as local request coalescing aren't sufficient.

### Refreshing the Cache Before Expiration

Instead of waiting for a popular cache entry to expire, we can refresh it in the background before expiration.

For example, assume that the cached movie details have a TTL of 10 minutes.

After 8 minutes, an incoming request can trigger an asynchronous refresh while continuing to serve the existing movie details.

```text
0 minutes       8 minutes        10 minutes
    |                |                |
    v                v                v
Cache Created    Refresh Begins    Hard Expiry
    |                |
    +----------------+
      Serve Cached Data
```

This reduces the number of requests that encounter an actual cache miss.

We should ensure that the refresh operation itself is coalesced so that multiple requests don't independently trigger the same refresh.

### Stale-While-Revalidate

Another approach is to allow cached data to remain available for a limited period while a background process refreshes it.

We can maintain two expiration thresholds:

- **Soft TTL:** After this duration, the cached entry becomes eligible for refresh.
- **Hard TTL:** After this duration, the existing cached value should no longer be served.

```text
     Fresh Data          Stale but Serveable
          |                       |
          v                       v
    +-------------+-----------------------+
    |   0 - 8 min |      8 - 10 min       |
    +-------------+-----------------------+
                  ^                       ^
               Soft TTL                Hard TTL
```

When a request arrives after the soft TTL, we can return the existing movie details and trigger a background refresh.

Once the hard TTL is reached, the application must fetch or wait for fresh data, or return an appropriate failure response.

For example, serving a slightly outdated movie rating while refreshing it in the background might be acceptable.

However, we should evaluate the business requirements before serving stale metadata for a movie that has been removed from the catalog.

## Problem 4: What if Users Keep Requesting Data That Doesn't Exist?

Let's assume that a user requests details of a movie that doesn't exist in our system.

```text
GET /movies/MOV-99999
```

Since the movie isn't available in the cache, the Movie Catalog Service queries the database.

The database returns no result.

If we don't cache this result, every subsequent request for the same nonexistent movie will again reach the database.

Now, imagine thousands of such requests due to incorrect links, outdated references or malicious traffic.

Our cache doesn't protect the database because the requested movie doesn't exist.

This problem is commonly referred to as **cache penetration**.

### Negative Caching

Instead of caching only successful responses, we can also cache the fact that a particular resource doesn't exist.

```text
Key: movie:MOV-99999

Value: NOT_FOUND

TTL: 30 seconds
```

Subsequent requests for the same movie ID can immediately return a not-found response without querying the database.

However, what happens if the movie is added to the catalog shortly after we cache the not-found response?

The application might continue returning an incorrect not-found result until the cache entry expires.

Hence, negative cache entries should generally have a shorter TTL.

We can also explicitly invalidate the negative cache entry whenever a new movie is added.

Another important consideration here is that we should distinguish between a genuine not-found result and a temporary database failure.

If the database request times out, we shouldn't populate the cache with a `NOT_FOUND` value.

### Using a Bloom Filter

Negative caching helps when the same nonexistent movie IDs are requested repeatedly.

But what if the requests contain a large number of different nonexistent movie IDs?

Caching each of them might consume significant memory while still allowing the initial database requests to occur.

One approach is to use a Bloom filter.

A Bloom filter is a probabilistic data structure that helps determine whether an element might be present in a set.

For our application, we can maintain a Bloom filter containing the IDs of movies available in the catalog.

```text
                Incoming Movie ID
                        |
                        v
                   Bloom Filter
                   /           \
                  /             \
        Definitely Absent    Possibly Present
               |                     |
               v                     v
           Return 404          Check Cache
                                      |
                                   Cache Miss
                                      |
                                      v
                                Movie Database
```

A correctly maintained standard Bloom filter can produce false positives, but not false negatives for elements that have been inserted into it.

If the filter tells us that a movie might exist, we still need to check the cache or database.

If it tells us that the movie definitely doesn't exist, we can avoid the database lookup, provided the filter accurately represents the current catalog.

However, keeping the Bloom filter updated is important.

If a newly added movie hasn't been inserted into the filter yet, relying exclusively on the filter might incorrectly reject a valid request.

A standard Bloom filter also doesn't directly support deleting individual elements. We might need periodic rebuilding or a different variant of the data structure.

Hence, we need to design how additions, deletions and filter synchronization are handled before using it in the request path.

Input validation and rate limiting can further help protect our system from excessive requests for invalid movie IDs.

## Problem 5: What if a Large Number of Cache Entries Expire Together?

Let's assume that our Movie Catalog Service preloads thousands of popular movies into the cache when it starts.

All these cache entries are configured with a TTL of 10 minutes.

What happens after 10 minutes?

A large number of cache entries expire around the same time.

Incoming requests for different movies now start reaching the database.

Unlike a cache stampede, where multiple requests are trying to populate the same cache key, this scenario involves a large number of cache keys becoming unavailable simultaneously.

This is commonly referred to as a **cache avalanche**.

A similar situation can occur when an entire cache cluster becomes unavailable.

```text
Before Expiration

Requests -----> Cache -----> Small Database Load


After Expiration

Requests -----> Cache Misses -----> Large Database Load
```

### Adding Randomness to TTL

One way to prevent multiple entries from expiring simultaneously is to introduce randomness into their expiration times.

Instead of assigning a fixed TTL of 10 minutes to every entry, we can assign a TTL between 8 and 10 minutes.

```java
long baseTtl = 480;

long jitter = ThreadLocalRandom.current()
    .nextLong(121);

cache.set(
    cacheKey,
    movie,
    Duration.ofSeconds(baseTtl + jitter)
);
```

Now, different movie details expire at different times.

This helps distribute cache misses over a larger time window rather than generating a sudden spike in database traffic.

The maximum TTL should remain within the acceptable freshness requirements of our application.

### Cache Warming

For frequently accessed movies, we can proactively populate the cache before they receive significant traffic.

For example, if a highly anticipated movie is scheduled to be released on Friday, we can populate its details in the cache before users start browsing the newly released movies section.

Cache warming can also be useful:

- Before an expected traffic spike.
- While bringing new infrastructure into service.
- During a gradual cache cluster replacement.
- Before promoting a popular collection of movies.

However, cache warming should also be rate-limited.

Loading thousands of movie details simultaneously might overload the database even before the actual user traffic arrives.

Other mechanisms such as request coalescing, background refresh and bounded database concurrency can further help reduce the impact of a cache avalanche.

Let's summarize the differences between the three problems discussed so far.

| Problem | Scenario | Possible Solutions |
| --- | --- | --- |
| Cache Stampede | Many requests miss the same cache key | Request coalescing, distributed locks, background refresh |
| Cache Penetration | Requests access nonexistent data | Negative caching, Bloom filters, input validation |
| Cache Avalanche | Multiple entries expire together or the cache becomes unavailable | TTL jitter, cache warming, failover, load protection |

## Problem 6: How Do We Decide Which Data Should Be Removed From the Cache?

Caches generally have a limited amount of memory.

As users browse more movies, the number of entries stored in our cache keeps increasing.

Eventually, we might not have enough memory to store new entries.

We need a mechanism to determine which existing entries should be removed to make space for new ones.

This is known as cache eviction.

### Least Recently Used (LRU)

In this approach, the cache removes the entry that hasn't been accessed for the longest duration.

Consider a cache that can store details of three movies:

```text
Most Recently Used          Least Recently Used

    Movie A       Movie B       Movie C
```

If a request for Movie D arrives and the cache is full, Movie C is removed.

```text
Most Recently Used          Least Recently Used

    Movie D       Movie A       Movie B
```

LRU works well when recently accessed data is likely to be accessed again.

However, consider a crawler that sequentially requests details of thousands of different movies.

These movies might not be requested again, but they could evict frequently accessed movie details from the cache.

### Least Frequently Used (LFU)

In this approach, the cache removes entries that have been accessed less frequently.

```text
Movie A: 100 accesses

Movie B:  50 accesses

Movie C:   2 accesses
```

If the cache needs to make room for a new entry, Movie C would be a candidate for eviction.

LFU can be useful for workloads where certain movies remain popular over a longer duration.

However, a movie that was extremely popular several months ago might continue occupying the cache even when users are no longer frequently accessing its details.

Hence, practical LFU implementations might use frequency decay or other approximations to account for changing access patterns.

### FIFO and Other Policies

Another approach is First In, First Out, where the oldest inserted entry is removed irrespective of its access pattern.

While simpler, this might not be suitable for workloads with frequently accessed long-lived data.

Some caching systems also support random eviction or policies that consider the remaining expiration time of entries.

| Eviction Policy | Basis for Eviction | Suitable Workload |
| --- | --- | --- |
| LRU | Most recent access | Frequently changing working sets |
| LFU | Access frequency | Movies with relatively stable popularity |
| FIFO | Insertion order | Simpler workloads |
| TTL-based | Remaining expiration time | Workloads with expiring cache entries |

One important thing to understand is that expiration and eviction are different mechanisms.

**Expiration** invalidates a cache entry because its configured lifetime has ended.

**Eviction** removes a cache entry because the cache needs to reclaim resources.

An entry can be evicted even before its TTL expires.

Hence, we shouldn't assume that a cached entry will necessarily remain available throughout its configured TTL.

## Problem 7: What if a Single Cache Server Is Not Enough?

So far, we have assumed that the cache can handle the traffic generated by our application.

But what happens as the number of movies in our catalog and the incoming request traffic continue to increase?

A single cache server might not have sufficient memory or processing capacity to handle all the data and traffic.

We can distribute cached entries across multiple cache servers.

This is known as cache sharding.

```text
               Movie Catalog Service
                         |
                         v
                   Key Routing
                         |
           +-------------+-------------+
           |             |             |
           v             v             v
        Cache A       Cache B       Cache C
        Movies        Movies        Movies
        1, 4, 7       2, 5, 8       3, 6, 9
```

A routing mechanism determines which cache server should store a particular key.

One simple approach is to use a hash of the cache key.

```java
int serverIndex =
    Math.floorMod(key.hashCode(), serverCount);
```

For a fixed number of cache servers, this can help distribute keys across different servers.

But what happens when we add another cache server?

The value of `serverCount` changes, which can cause a large percentage of existing keys to be mapped to different servers.

Even though the data is still present in the original caches, requests might now be routed to different cache servers and result in cache misses.

This can lead to a sudden increase in database traffic.

### Consistent Hashing

Consistent hashing helps reduce the number of keys that need to be remapped when a server is added or removed.

Instead of calculating the server using a simple modulo operation, servers and keys are mapped to positions on a hash ring.

Each key is assigned to a server based on its position on the ring.

```text
                    Cache A
                       |
                 .-----------.
               /               \
              /                 \
         Cache C                 Cache B
              \                 /
               \               /
                 '-----------'
```

When another cache server is introduced, only a portion of the keys need to be reassigned.

Virtual nodes can also be introduced to help distribute the keys more evenly and accommodate servers with different capacities.

Different distributed caching systems implement partitioning differently.

For example, Redis Cluster divides the keyspace into 16,384 hash slots. These slots are distributed across cluster nodes and can be migrated when nodes are added or removed.

The underlying objective is the same: distribute data and traffic without unnecessarily remapping the entire cache whenever infrastructure changes.

However, distributing keys uniformly doesn't necessarily mean that the request traffic will also be distributed uniformly.

## Problem 8: What if One Cache Key Receives a Large Percentage of the Traffic?

Let's consider a scenario where a new season of a highly anticipated TV show has just been released.

Our application receives 100,000 requests per second, and 60,000 of these requests are for the details of the same TV show.

Assume that we have three cache shards.

```text
                Incoming Requests
                       |
          +------------+------------+
          |            |            |
          v            v            v
       Cache A      Cache B      Cache C
        20K/s        60K/s        20K/s
                       |
                       v
                Popular TV Show
```

Even though our cache keys are distributed across multiple servers, requests for a particular key continue reaching the same cache server.

This can overload one cache shard while other shards still have sufficient capacity available.

This is commonly referred to as the **hot key problem**.

### Can Adding More Cache Shards Solve This Problem?

Not necessarily.

Adding more cache shards helps distribute different keys across multiple servers.

However, the requests for a particular key are still routed to the shard responsible for storing that key.

Hence, we need a different mechanism to distribute the traffic for a single popular key.

### Local Caching

One way to handle frequently accessed movie details is to introduce an in-memory cache within each Movie Catalog Service instance.

```text
          Movie Catalog Service Instances

       +-----------+      +-----------+
       | Instance A|      | Instance B|
       | Local L1  |      | Local L1  |
       +-----+-----+      +-----+-----+
             |                  |
             +--------+---------+
                      |
                      v
                Distributed Cache
                       L2
                      |
                      v
                 Movie Database
```

The application first checks its local cache.

If the entry isn't available, it checks the distributed cache.

If the distributed cache also doesn't contain the entry, the application fetches the movie details from the database.

Since local cache lookups don't require a network call, they can further reduce latency.

More importantly, requests for the popular TV show can be served by local caches across multiple application instances rather than being directed to a single distributed cache shard.

For example, assume that our Movie Catalog Service has 100 instances.

If the 60,000 requests per second are evenly distributed across these instances, each instance would handle approximately 600 requests per second for that TV show.

Once the corresponding movie details are available in their local caches, a large percentage of these requests wouldn't even need to reach the distributed cache.

However, local caches introduce another consistency challenge.

What happens when the movie details are updated?

Even if we invalidate the entry in the distributed cache, the corresponding entries within individual application instances might still remain available.

We might need to use:

- Short TTLs for local cache entries.
- Version-based cache keys.
- Invalidation notifications propagated to all relevant instances.

If we use Kafka for local cache invalidation, having all the application instances in the same consumer group wouldn't broadcast each invalidation event to every instance.

We would need an appropriate fan-out mechanism or independent subscriptions.

Hence, introducing additional caching layers improves performance but also increases the complexity of maintaining cache consistency.

### Replicating Popular Entries

Another approach is to maintain multiple copies of frequently accessed data across different cache nodes.

Read requests can then be distributed across those copies.

However, replicating data increases memory consumption and makes cache invalidation more complicated.

Read replicas might also return stale values depending on the replication mechanism.

### Using a CDN

For publicly accessible movie posters, thumbnails and promotional images, we can use a Content Delivery Network.

Instead of every request reaching our application or underlying image storage, the image can be cached at geographically distributed edge locations.

For example, a user in Singapore and a user in London might receive the same movie poster from different CDN locations.

```text
       Users in Asia          Users in Europe
              |                      |
              v                      v
        CDN Location A         CDN Location B
              |                      |
              +----------+-----------+
                         |
                         v
                    Image Origin
```

This reduces both the latency experienced by users and the traffic reaching our origin infrastructure.

A CDN is particularly useful for resources that are:

- Publicly accessible.
- Frequently requested.
- Relatively static.
- Served to users across multiple geographical locations.

Versioned URLs can make caching such resources easier.

For example:

```text
/posters/MOV-101-v1.jpg

/posters/MOV-101-v2.jpg
```

Whenever the movie poster is updated, a new versioned URL can be associated with the movie's metadata.

The old poster can continue being cached without affecting requests for the new version.

However, if an image needs to be removed, we might need explicit CDN invalidation, shorter cache lifetimes or additional access controls.

It is also important to distinguish public movie metadata and images from personalized or restricted resources.

For our application, we are focusing on public catalog information. Personalized watchlists, viewing entitlements and playback authorization would require separate caching and consistency considerations.

## Problem 9: What if the Cache Itself Becomes Unavailable?

So far, we have discussed how caching helps reduce database traffic.

Let's revisit our earlier example.

```text
Incoming Requests:        100,000/sec

Requests Served by Cache:  95,000/sec

Requests Reaching DB:       5,000/sec
```

Now, assume that our entire distributed cache becomes unavailable.

If we simply bypass the cache for every incoming request, the database might suddenly receive 100,000 requests per second.

This is 20 times the traffic it was previously handling.

Even though caching is often introduced as a performance optimization, our application might have become dependent on the cache for handling its normal workload.

Simply falling back to the database might cause another production outage.

### How Can We Handle This?

We can introduce multiple mechanisms to reduce the impact of a cache outage.

### 1\. Cache Replication and Failover

We can maintain replicas so that another cache node can take over if a primary node becomes unavailable.

This reduces the impact of individual node failures.

However, it doesn't eliminate the possibility of a complete cluster outage or data loss.

### 2\. Local Cache Fallback

If the distributed cache is unavailable, previously cached movie details from the local cache can continue being served wherever acceptable.

This allows a percentage of requests to be processed without reaching the database.

### 3\. Rate-Limited Database Fallback

Instead of forwarding all incoming cache misses to the database, we can limit the number of concurrent database requests.

Additional requests can be rejected or delayed within bounded limits.

For example, if our database can sustainably handle 10,000 read requests per second, we shouldn't allow unrestricted fallback traffic of 100,000 requests per second.

### 4\. Circuit Breaker

If the distributed cache is unavailable, repeatedly waiting for cache lookups to time out can increase request latency and resource utilization.

A circuit breaker can temporarily prevent requests from being sent to the unhealthy cache dependency.

During this period, the application can use the local cache or a controlled database fallback.

We discussed similar mechanisms while designing resilient microservices.

### 5\. Request Coalescing

Multiple requests for the same movie can share a single database lookup, reducing duplicate work during the outage.

This is particularly useful for popular movies that continue receiving a large percentage of the traffic.

### 6\. Graceful Degradation

Instead of making the entire movie browsing experience unavailable, we might temporarily serve previously cached public movie metadata where the business requirements allow it.

For example, displaying a slightly outdated movie rating might be better than returning an error for the complete movie details page.

We might also temporarily omit nonessential sections such as trending recommendations if generating them would put additional load on the database.

We should also consider how the cache recovers after an outage.

If the cache becomes available again but doesn't contain any of the previous entries, unrestricted traffic might continue reaching the database until the cache is repopulated.

This is why controlled cache warming and request coalescing are useful during recovery as well.

## Monitoring and Observability

Introducing a cache can significantly reduce response times and database traffic.

But how do we determine whether the cache is actually improving the performance of our application?

One of the most commonly monitored metrics is the cache hit ratio.

```text
Cache Hit Ratio = Cache Hits / Total Cache Lookups
```

A higher cache hit ratio generally indicates that a larger percentage of requests are being served from the cache.

However, cache hit ratio alone isn't sufficient.

For example, our application might have a cache hit ratio of 99%, but if it receives one million requests per second, the remaining 1% still represents 10,000 cache misses per second.

Depending on our request coalescing and fallback mechanisms, these misses could translate into a significant number of database queries.

Similarly, our application might have a high overall cache hit ratio while a particular cache shard is overloaded due to a hot key.

Some important metrics we should monitor include:

| Metric | Significance |
| --- | --- |
| Cache Hit Ratio | Percentage of successful cache lookups |
| Cache Miss Rate | Number of requests not served from cache |
| Cache Lookup Latency | Time taken for cache operations |
| Memory Utilization | Identifies memory saturation |
| Eviction Rate | Indicates entries removed due to memory pressure |
| Expiration Rate | Indicates entries reaching their TTL |
| Cache Error Rate | Identifies unsuccessful cache operations |
| Per-Shard Traffic | Identifies uneven traffic distribution |
| Hot Key Frequency | Identifies excessively accessed keys |
| Replication Lag | Indicates delays between primary and replicas |
| Cache Invalidation Lag | Measures delay in propagating movie metadata updates |
| Database Read Rate | Measures the actual reduction in database traffic |
| Cache Refresh Failure Rate | Identifies unsuccessful background refresh operations |

For applications with multiple caching layers, we should monitor each layer independently.

For example, a high CDN hit ratio doesn't necessarily mean that our distributed cache is performing efficiently.

Similarly, the local cache might be absorbing most of the traffic while the distributed cache handles relatively few requests.

We should also monitor business-level metrics such as:

- Movie details page latency.
- Time taken for updated movie metadata to become visible to users.
- Percentage of requests serving stale movie details.
- Time taken for removed movies to disappear from discovery results.
- Time taken to recover normal catalog performance after a cache outage.

These metrics help us understand whether caching is improving the user experience without compromising the correctness and reliability of our application.

## Putting Everything Together

Let's revisit the architecture of our movie streaming application after introducing the different mechanisms discussed above.

```text
                          Users
                            |
                            v
                      CDN / Edge Cache
                            |
                         Cache Miss
                            |
                            v
                   Movie Catalog Service
                            |
                            v
                      Local Cache (L1)
                            |
                         Cache Miss
                            |
                            v
                  Distributed Cache (L2)
                            |
                         Cache Miss
                            |
                            v
                 Request Coalescing Layer
                            |
                            v
                      Movie Database
```

For publicly cacheable movie metadata, the CDN can optionally cache API responses based on appropriate cache-control policies.

For posters and thumbnails, the CDN can fetch images directly from the configured image origin.

```text
                    Movie Posters
                     and Images
                          |
                          v
                     CDN Cache
                          |
                       Cache Miss
                          |
                          v
                   Image Origin Store
```

The local cache reduces network calls and helps distribute requests for frequently accessed movie details.

The distributed cache reduces the load on the Movie Database and allows multiple application instances to reuse cached entries.

We also need a mechanism to propagate movie metadata updates across the different caching layers.

```text
                Catalog Admin Service
                          |
                          v
                 Database Transaction
                          |
                   +------+------+
                   |             |
                   v             v
             Movie Database    Outbox
                                 |
                                 v
                          Event Publisher
                                 |
                                 v
                               Kafka
                                 |
                                 v
                        Cache Invalidation
                             Service
                                 |
             +-------------------+-------------------+
             |                   |                   |
             v                   v                   v
         CDN Purge         Distributed Cache      Local Cache
       (If Required)         Invalidation         Invalidation
```

Depending on the type of data, we can use different caching policies.

| Data Type | Possible Caching Strategy |
| --- | --- |
| Movie posters and thumbnails | Versioned URLs with long CDN TTLs |
| Movie title, cast and description | Cache-aside with TTL and invalidation |
| Movie ratings | Shorter TTL or background refresh |
| Trending movie lists | Short TTL and periodic refresh |
| Frequently accessed movie details | Local and distributed caching |
| Newly released popular movies | Proactive cache warming |
| Removed movies | Explicit invalidation across affected layers |
| Nonexistent movie IDs | Negative caching with short TTL |

Let's summarize the problems and mechanisms we have discussed.

| Problem | Possible Solution |
| --- | --- |
| Cache contains outdated movie details | TTL and cache invalidation |
| Database update succeeds but invalidation fails | Event-driven invalidation with Transactional Outbox |
| Concurrent reads and writes populate stale data | Versioned keys and atomic version checks |
| Multiple requests miss the same key | Request coalescing |
| Frequently accessed data expires | Background refresh and stale-while-revalidate |
| Requests access nonexistent movie IDs | Negative caching and Bloom filters |
| Multiple cache entries expire simultaneously | TTL jitter and controlled cache warming |
| Cache reaches its memory limit | Eviction policies |
| Single cache server cannot handle the workload | Cache sharding |
| A single key receives excessive traffic | Local caching, replication and CDN |
| Cache becomes unavailable | Failover and bounded database fallback |
| Cache behaviour is difficult to understand | Metrics and observability |

There is no single caching strategy that solves all these problems.

The appropriate design depends on factors such as access patterns, data size, update frequency, acceptable staleness and the capacity of the underlying systems.

## Conclusion

Caching is often introduced into a system with the objective of reducing latency and improving performance.

However, as the system scales, caching becomes more than just a performance optimization.

It influences the consistency of our data, the availability of our application and the load experienced by downstream systems.

Introducing multiple caching layers can help us serve millions of requests efficiently, but it also makes cache invalidation and failure recovery more complicated.

One of the important questions while designing a caching solution is not just how much traffic the cache can handle. We should also understand what happens when the cache is empty, when the data changes or when the cache itself becomes unavailable.

A well-designed caching system should improve performance under normal circumstances without compromising the correctness and reliability of the application when things go wrong.
