import { SiteImage } from "../components/SiteImage";
import { DiagramFallback } from "../components/DiagramFallback";
import { siteUrl } from "../lib/paths";

export function ArticleContent() {
  return (
  <section aria-labelledby={"title-caching-at-scale-beyond-cache-hits-and-misses"} className={"reading-page"} data-reading={"caching-at-scale-beyond-cache-hits-and-misses"}>
    <div className={"article-crumb"}>
      <a href={siteUrl("#about")}>{"Home"}</a>
      <span>{"/"}</span>
      <a href={siteUrl("#writing")}>{"Writing"}</a>
      <span>{"/"}</span>
      <span>{"Caching at Scale: Beyond Cache Hits and Misses"}</span>
    </div>
    <article className={"reading-content"}>
      <header className={"reading-header"}>
        <div className={"label"}>
          {"Distributed Systems"}
        </div>
        <h1 id={"title-caching-at-scale-beyond-cache-hits-and-misses"}>{"Caching at Scale: Beyond Cache Hits and Misses"}</h1>
        <p className={"article-meta"}>{"Radhika "}<span>{"·"}</span>{" Updated Dec 1, 2026"}</p>
      </header>
      <div className={"reading-cover article-cover"}>
        <DiagramFallback className="cover-fallback" kind="graph" />
        <SiteImage alt={"Caching: performance, consistency and scalability"} className={"original-cover loaded"} decoding={"async"} loading={"eager"} src={siteUrl("assets/images/covers/caching-at-scale-beyond-cache-hits-and-misses.webp")} />
      </div>
      <nav aria-label={"In this article"} className={"article-toc"} hidden>
        <strong>{"In this article"}</strong>
        <ul>
          <li><a href={"#caching-at-scale-beyond-cache-hits-and-misses--understanding-the-architecture"}>{"Understanding the Architecture"}</a></li>
          <li><a href={"#caching-at-scale-beyond-cache-hits-and-misses--how-does-caching-improve-performance"}>{"How Does Caching Improve Performance?"}</a></li>
          <li><a href={"#caching-at-scale-beyond-cache-hits-and-misses--understanding-different-caching-strategies"}>{"Understanding Different Caching Strategies"}</a></li>
          <li><a href={"#caching-at-scale-beyond-cache-hits-and-misses--problem-1-what-if-the-data-is-updated-in-the-database-but-not-in-the-cache"}>{"Problem 1: What if the Data Is Updated in the Database but Not in the Cache?"}</a></li>
          <li><a href={"#caching-at-scale-beyond-cache-hits-and-misses--problem-2-can-we-still-end-up-with-stale-data-after-invalidating-the-cache"}>{"Problem 2: Can We Still End Up With Stale Data After Invalidating the Cache?"}</a></li>
          <li><a href={"#caching-at-scale-beyond-cache-hits-and-misses--problem-3-what-happens-when-thousands-of-requests-encounter-a-cache-miss-at-the-same-time"}>{"Problem 3: What Happens When Thousands of Requests Encounter a Cache Miss at the Same Time?"}</a></li>
          <li><a href={"#caching-at-scale-beyond-cache-hits-and-misses--problem-4-what-if-users-keep-requesting-data-that-doesn-t-exist"}>{"Problem 4: What if Users Keep Requesting Data That Doesn't Exist?"}</a></li>
          <li><a href={"#caching-at-scale-beyond-cache-hits-and-misses--problem-5-what-if-a-large-number-of-cache-entries-expire-together"}>{"Problem 5: What if a Large Number of Cache Entries Expire Together?"}</a></li>
          <li><a href={"#caching-at-scale-beyond-cache-hits-and-misses--problem-6-how-do-we-decide-which-data-should-be-removed-from-the-cache"}>{"Problem 6: How Do We Decide Which Data Should Be Removed From the Cache?"}</a></li>
          <li><a href={"#caching-at-scale-beyond-cache-hits-and-misses--problem-7-what-if-a-single-cache-server-is-not-enough"}>{"Problem 7: What if a Single Cache Server Is Not Enough?"}</a></li>
          <li><a href={"#caching-at-scale-beyond-cache-hits-and-misses--problem-8-what-if-one-cache-key-receives-a-large-percentage-of-the-traffic"}>{"Problem 8: What if One Cache Key Receives a Large Percentage of the Traffic?"}</a></li>
          <li><a href={"#caching-at-scale-beyond-cache-hits-and-misses--problem-9-what-if-the-cache-itself-becomes-unavailable"}>{"Problem 9: What if the Cache Itself Becomes Unavailable?"}</a></li>
          <li><a href={"#caching-at-scale-beyond-cache-hits-and-misses--monitoring-and-observability"}>{"Monitoring and Observability"}</a></li>
          <li><a href={"#caching-at-scale-beyond-cache-hits-and-misses--putting-everything-together"}>{"Putting Everything Together"}</a></li>
          <li><a href={"#caching-at-scale-beyond-cache-hits-and-misses--conclusion"}>{"Conclusion"}</a></li>
        </ul>
      </nav>
      <div className={"article-body"}>
        <p>{"Caching is one of the commonly used techniques to improve the performance and scalability of an application."}</p>
        <p>{"Instead of fetching the same data from a database or performing an expensive computation for every incoming request, we can temporarily store the result in a cache and reuse it for subsequent requests."}</p>
        <p>{"This helps reduce the load on our downstream systems and allows us to serve requests with lower latency."}</p>
        <p>{"Let's consider an online movie streaming platform where users can browse movies and TV shows, view their details and explore trending titles."}</p>
        <p>{"Every time a user opens a movie's details page, the application needs to fetch information such as:"}</p>
        <ul>
          <li>{"Movie title and description."}</li>
          <li>{"Cast and genre."}</li>
          <li>{"Release date and duration."}</li>
          <li>{"Ratings."}</li>
          <li>{"Posters and thumbnails."}</li>
        </ul>
        <p>{"A large number of users might be requesting information about the same set of movies, especially when a popular movie or a new season of a TV show is released."}</p>
        <p>{"Should we fetch this information from the database every time a user requests it?"}</p>
        <p>{"Probably not."}</p>
        <p>{"Since movie metadata is read frequently but updated relatively less often, it makes a good candidate for caching."}</p>
        <p>{"But what happens when the movie details are updated? What if thousands of users request the same movie immediately after its cached entry expires? What happens if the cache itself becomes unavailable?"}</p>
        <p>{"While introducing a cache might seem straightforward, managing it in a distributed system introduces a different set of challenges."}</p>
        <p>{"In this article, let's understand these challenges and the mechanisms we can use to handle them."}</p>
        <h2 id={"caching-at-scale-beyond-cache-hits-and-misses--understanding-the-architecture"}>{"Understanding the Architecture"}</h2>
        <p>{"Let's start with a simplified architecture of our movie streaming application."}</p>
        <p>{"For the scope of this article, we will focus on the movie catalog and discovery experience rather than the actual video streaming functionality."}</p>
        <pre><code className={"language-text"}>{"                    Users\n                      |\n                      v\n              Movie Catalog Service\n                      |\n                      v\n                Movie Database\n                      ^\n                      |\n              Catalog Admin Service\n                      ^\n                      |\n                Administrator\n"}</code></pre>
        <p>{"The Catalog Admin Service is responsible for adding new movies to the catalog and updating their details."}</p>
        <p>{"The Movie Catalog Service fetches the movie information from the underlying database and returns it to the users."}</p>
        <p>{"Now, assume that our Movie Catalog Service receives 100,000 requests per second."}</p>
        <p>{"A large percentage of these requests might be for the same set of popular movies and TV shows."}</p>
        <p>{"Instead of querying the database for every incoming request, we can introduce a cache between the Movie Catalog Service and the Movie Database."}</p>
        <pre><code className={"language-text"}>{"                    Users\n                      |\n                      v\n              Movie Catalog Service\n                      |\n             +--------+--------+\n             |                 |\n             v                 v\n           Cache          Movie Database\n"}</code></pre>
        <p>{"Whenever a request is received, the Movie Catalog Service first checks whether the requested movie details are available in the cache."}</p>
        <p>{"If the details are available, they can be returned directly from the cache. Otherwise, the service fetches the information from the database and populates the cache before returning the response."}</p>
        <p>{"These scenarios are commonly referred to as a "}<strong>{"cache hit"}</strong>{" and a "}<strong>{"cache miss"}</strong>{"."}</p>
        <h2 id={"caching-at-scale-beyond-cache-hits-and-misses--how-does-caching-improve-performance"}>{"How Does Caching Improve Performance?"}</h2>
        <p>{"Let's assume that our application receives 100,000 requests per second and has a cache hit ratio of 95%."}</p>
        <div className={"table-scroll"}>
          <table>
            <thead>
              <tr>
                <th>{"Metric"}</th>
                <th>{"Value"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{"Incoming Requests"}</td>
                <td>{"100,000/sec"}</td>
              </tr>
              <tr>
                <td>{"Cache Hit Ratio"}</td>
                <td>{"95%"}</td>
              </tr>
              <tr>
                <td>{"Requests Served from Cache"}</td>
                <td>{"95,000/sec"}</td>
              </tr>
              <tr>
                <td>{"Requests Reaching Database"}</td>
                <td>{"5,000/sec"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>{"Instead of handling 100,000 read requests per second, our database now needs to handle around 5,000 read requests per second, assuming each cache miss results in one database request."}</p>
        <p>{"Apart from reducing the load on the database, caching can also help improve response times."}</p>
        <p>{"Let's assume the following latencies:"}</p>
        <div className={"table-scroll"}>
          <table>
            <thead>
              <tr>
                <th>{"Operation"}</th>
                <th>{"Latency"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{"Cache Lookup"}</td>
                <td>{"2 ms"}</td>
              </tr>
              <tr>
                <td>{"Database Read"}</td>
                <td>{"50 ms"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>{"A large percentage of our requests can now retrieve movie details within a few milliseconds."}</p>
        <p>{"However, before introducing caching into our application, we need to decide how data will be populated, updated and removed from the cache."}</p>
        <h2 id={"caching-at-scale-beyond-cache-hits-and-misses--understanding-different-caching-strategies"}>{"Understanding Different Caching Strategies"}</h2>
        <p>{"There are multiple ways in which an application can interact with a cache."}</p>
        <p>{"Let's understand some of the commonly used caching strategies."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--1-cache-aside"}>{"1. Cache-Aside"}</h3>
        <p>{"In this approach, the application is responsible for reading data from the cache and populating it whenever a cache miss occurs."}</p>
        <pre><code className={"language-text"}>{"              Movie Catalog Service\n                        |\n                        v\n                   Check Cache\n                   /         \\\n              Cache Hit    Cache Miss\n                 |             |\n                 |             v\n                 |       Read Database\n                 |             |\n                 |             v\n                 |       Populate Cache\n                 |             |\n                 +------+------+\n                        |\n                        v\n                Return Movie Details\n"}</code></pre>
        <p>{"A simplified implementation might look like this:"}</p>
        <pre><code className={"language-java"}>{"public Movie getMovie(String movieId) {\n\n    String cacheKey = \"movie:\" + movieId;\n\n    Movie movie = cache.get(cacheKey);\n\n    if (movie != null) {\n        return movie;\n    }\n\n    movie = movieRepository.findById(movieId);\n\n    if (movie != null) {\n        cache.set(\n            cacheKey,\n            movie,\n            Duration.ofMinutes(10)\n        );\n    }\n\n    return movie;\n}\n"}</code></pre>
        <p>{"One advantage of this approach is that only the data that is actually requested gets populated into the cache."}</p>
        <p>{"We don't need to load the entire movie catalog into the cache beforehand."}</p>
        <p>{"However, the first request for an uncached movie will take longer since it needs to fetch the data from the database."}</p>
        <p>{"We also need to explicitly handle cache invalidation whenever the underlying data changes."}</p>
        <p>{"Cache-aside is a commonly used approach for read-heavy applications like our movie catalog."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--2-read-through-cache"}>{"2. Read-Through Cache"}</h3>
        <p>{"In a read-through caching strategy, the application reads data through a cache abstraction."}</p>
        <p>{"If the requested data is not available in the cache, the caching layer is responsible for fetching it from the underlying database."}</p>
        <pre><code className={"language-text"}>{"       Movie Catalog Service\n                 |\n                 v\n               Cache\n                 |\n             Cache Miss\n                 |\n                 v\n           Movie Database\n"}</code></pre>
        <p>{"Unlike cache-aside, the application doesn't need to explicitly implement the logic for fetching and populating data on a cache miss."}</p>
        <p>{"The cache abstraction handles this through a configured data loader or integration with the underlying data store."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--3-write-through-cache"}>{"3. Write-Through Cache"}</h3>
        <p>{"In this approach, writes are handled through the caching layer, which synchronously updates the underlying database as part of the write operation."}</p>
        <pre><code className={"language-text"}>{"       Catalog Admin Service\n                 |\n                 v\n               Cache\n                 |\n                 v\n           Movie Database\n"}</code></pre>
        <p>{"The operation is considered successful only after the required updates have been completed."}</p>
        <p>{"This helps keep the cache populated with recently updated movie details."}</p>
        <p>{"However, the write latency might increase since the operation involves updating both the cache and the database."}</p>
        <p>{"We also need to understand how failures between these operations are handled."}</p>
        <p>{"Simply updating both the cache and database synchronously doesn't automatically make the two operations atomic."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--4-write-behind-cache"}>{"4. Write-Behind Cache"}</h3>
        <p>{"In this approach, the application writes data to the cache, and the underlying database is updated asynchronously."}</p>
        <pre><code className={"language-text"}>{"       Catalog Admin Service\n                 |\n                 v\n               Cache\n                 |\n         Asynchronous Write\n                 |\n                 v\n           Movie Database\n"}</code></pre>
        <p>{"This can help improve write throughput by allowing multiple updates to be batched."}</p>
        <p>{"However, what happens if the cache becomes unavailable before the updates are persisted in the database?"}</p>
        <p>{"We might lose some of the updates."}</p>
        <p>{"Hence, this approach requires a reliable mechanism for persisting and recovering pending writes."}</p>
        <p>{"For our movie catalog, we would want movie details to be durably stored in the database before acknowledging a successful update."}</p>
        <p>{"Since our application is also read-heavy, we can use the database as the source of truth and adopt a cache-aside strategy for the read path."}</p>
        <div className={"table-scroll"}>
          <table>
            <thead>
              <tr>
                <th>{"Strategy"}</th>
                <th>{"How Data Is Loaded or Updated"}</th>
                <th>{"Consideration"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{"Cache-Aside"}</td>
                <td>{"Application manages cache misses"}</td>
                <td>{"Application handles invalidation"}</td>
              </tr>
              <tr>
                <td>{"Read-Through"}</td>
                <td>{"Cache abstraction loads missing data"}</td>
                <td>{"Requires a configured data loader"}</td>
              </tr>
              <tr>
                <td>{"Write-Through"}</td>
                <td>{"Writes synchronously update the backing store"}</td>
                <td>{"Higher write latency and failure handling"}</td>
              </tr>
              <tr>
                <td>{"Write-Behind"}</td>
                <td>{"Backing store is updated asynchronously"}</td>
                <td>{"Durability and consistency challenges"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>{"Now that we have selected a caching strategy, let's understand what can go wrong."}</p>
        <h2 id={"caching-at-scale-beyond-cache-hits-and-misses--problem-1-what-if-the-data-is-updated-in-the-database-but-not-in-the-cache"}>{"Problem 1: What if the Data Is Updated in the Database but Not in the Cache?"}</h2>
        <p>{"Consider a movie that is available on our platform."}</p>
        <p>{"When a user requests the movie details, they are fetched from the database and populated into the cache."}</p>
        <pre><code className={"language-text"}>{"Cache Key: movie:MOV-101\n\nMovie Details:\n    Title: The Last Horizon\n    Duration: 120 minutes\n    Rating: 8.2\n    Version: 1\n"}</code></pre>
        <p>{"Now, assume that the movie's rating is updated from 8.2 to 8.7."}</p>
        <p>{"The Catalog Admin Service updates the underlying database."}</p>
        <pre><code className={"language-text"}>{"Database:\n    MOV-101 → Rating: 8.7, Version: 2\n\nCache:\n    MOV-101 → Rating: 8.2, Version: 1\n"}</code></pre>
        <p>{"The next user requesting the movie details receives the older rating from the cache instead of the updated rating."}</p>
        <p>{"This is commonly referred to as a "}<strong>{"stale cache problem"}</strong>{"."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--can-we-solve-this-using-ttl"}>{"Can We Solve This Using TTL?"}</h3>
        <p>{"One approach is to associate an expiration time with every cached entry."}</p>
        <p>{"This is known as Time to Live (TTL)."}</p>
        <p>{"For example:"}</p>
        <pre><code className={"language-java"}>{"cache.set(\n    \"movie:MOV-101\",\n    movie,\n    Duration.ofMinutes(10)\n);\n"}</code></pre>
        <p>{"After 10 minutes, the cached entry expires. The next request fetches the latest movie details from the database and populates the cache again."}</p>
        <p>{"But what happens if the movie details are updated immediately after they were cached?"}</p>
        <p>{"Users might continue receiving outdated information for almost 10 minutes."}</p>
        <p>{"Whether this is acceptable depends on the requirements of our application."}</p>
        <p>{"For example:"}</p>
        <ul>
          <li>{"A slightly outdated movie rating might be acceptable."}</li>
          <li>{"An outdated movie description might not significantly impact the user experience."}</li>
          <li>{"A movie that has been removed from the catalog should stop appearing in search and discovery results within an acceptable period."}</li>
        </ul>
        <p>{"TTL provides a mechanism to limit the lifetime of an individual cache entry, but it doesn't guarantee that every user receives the latest data immediately after an update."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--cache-invalidation"}>{"Cache Invalidation"}</h3>
        <p>{"Instead of waiting for the cache entry to expire, we can explicitly invalidate it whenever the corresponding data is updated."}</p>
        <pre><code className={"language-java"}>{"public void updateMovie(Movie movie) {\n\n    movieRepository.update(movie);\n\n    cache.delete(\n        \"movie:\" + movie.getId()\n    );\n}\n"}</code></pre>
        <p>{"Once the existing entry is removed from the cache, the next request fetches the updated movie details from the database."}</p>
        <pre><code className={"language-text"}>{"       Update Movie Database\n                |\n                v\n       Invalidate Cache Entry\n                |\n                v\n          Next Read Request\n                |\n                v\n          Fetch Latest Data\n                |\n                v\n           Populate Cache\n"}</code></pre>
        <p>{"This is a commonly used approach with cache-aside caching."}</p>
        <p>{"However, updating the database and invalidating the cache are two separate operations."}</p>
        <p>{"What happens if the database update succeeds but the application crashes before invalidating the cache?"}</p>
        <p>{"The old movie details continue to be served until the cache entry expires or another mechanism invalidates it."}</p>
        <p>{"We encountered a similar problem while designing reliable event-driven systems using Kafka."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--event-driven-cache-invalidation"}>{"Event-Driven Cache Invalidation"}</h3>
        <p>{"Instead of directly coupling the Catalog Admin Service with the caching infrastructure used by the Movie Catalog Service, we can publish a "}<code>{"MovieUpdated"}</code>{" event whenever the movie details are updated."}</p>
        <pre><code className={"language-text"}>{"           Catalog Admin Service\n                     |\n                     v\n            Database Transaction\n                     |\n              +------+------+\n              |             |\n              v             v\n        Movie Database    Outbox\n                            |\n                            v\n                      Event Publisher\n                            |\n                            v\n                          Kafka\n                            |\n                            v\n                   Cache Invalidation\n                        Consumer\n                            |\n                            v\n                     Delete Cache Key\n"}</code></pre>
        <p>{"We can use the Transactional Outbox Pattern to ensure that the movie metadata update and its corresponding event are persisted atomically."}</p>
        <p>{"A separate consumer can then process this event and invalidate the relevant cache entries."}</p>
        <p>{"For example:"}</p>
        <pre><code className={"language-json"}>{"{\n    \"eventId\": \"EVT-101\",\n    \"eventType\": \"MovieUpdated\",\n    \"movieId\": \"MOV-101\",\n    \"version\": 2\n}\n"}</code></pre>
        <p>{"The Cache Invalidation Consumer can use the movie ID to determine which cache entry needs to be invalidated."}</p>
        <p>{"This decouples the Catalog Admin Service from the caching infrastructure used by downstream services."}</p>
        <p>{"However, event-driven invalidation is asynchronous."}</p>
        <p>{"There might be a period between updating the database and invalidating the cache during which users continue receiving older movie details."}</p>
        <p>{"Hence, this approach generally provides eventual consistency rather than immediate consistency."}</p>
        <p>{"We should still use an appropriate TTL as a safety mechanism in case invalidation events are delayed or fail to reach their destination."}</p>
        <h2 id={"caching-at-scale-beyond-cache-hits-and-misses--problem-2-can-we-still-end-up-with-stale-data-after-invalidating-the-cache"}>{"Problem 2: Can We Still End Up With Stale Data After Invalidating the Cache?"}</h2>
        <p>{"Let's consider the following scenario."}</p>
        <p>{"Initially, the database contains Version 1 of a movie's details, and the corresponding cache entry is not available."}</p>
        <p>{"Two requests are being processed concurrently:"}</p>
        <ul>
          <li>{"Request A: Fetches the movie details."}</li>
          <li>{"Request B: Updates the movie details."}</li>
        </ul>
        <pre><code className={"language-text"}>{"Request A (Read)             Request B (Write)\n\nCache Miss\n     |\nRead Version 1\nfrom Database\n     |\n     |                       Update Database\n     |                       to Version 2\n     |                            |\n     |                       Invalidate Cache\n     |                            |\n     v\nPopulate Cache\nwith Version 1\n"}</code></pre>
        <p>{"Even though Request B successfully updates the database and invalidates the cache, Request A populates the cache with the older version after the invalidation operation."}</p>
        <p>{"Now we have stale data in the cache again."}</p>
        <p>{"This is one of the reasons why cache invalidation is more complicated in a distributed system than it initially appears."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--how-can-we-handle-this"}>{"How Can We Handle This?"}</h3>
        <p>{"There are different approaches depending on the consistency requirements of the application."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--version-based-cache-keys"}>{"Version-Based Cache Keys"}</h3>
        <p>{"Instead of using a single cache key for a movie, we can include the version of its metadata in the cache key."}</p>
        <pre><code className={"language-text"}>{"movie:MOV-101:v1\n\nmovie:MOV-101:v2\n"}</code></pre>
        <p>{"Whenever the movie details are updated, a new version is created."}</p>
        <p>{"The old version is not overwritten."}</p>
        <p>{"If a request knows that Version 2 is the current version, it looks for:"}</p>
        <pre><code className={"language-text"}>{"movie:MOV-101:v2\n"}</code></pre>
        <p>{"Even if another request subsequently populates the cache with Version 1, it doesn't overwrite the entry for Version 2."}</p>
        <p>{"However, there is another problem here."}</p>
        <p>{"How does the Movie Catalog Service know which version is currently available?"}</p>
        <p>{"We might maintain a separate mapping:"}</p>
        <pre><code className={"language-text"}>{"latest-version:MOV-101 → 2\n"}</code></pre>
        <p>{"This mapping also needs to be kept consistent with the source of truth."}</p>
        <p>{"If the mapping itself is stale, the application might continue looking up the older version."}</p>
        <p>{"For operations requiring immediate visibility of the latest version, the current version might need to be fetched from a strongly consistent metadata store."}</p>
        <p>{"Older cache entries can eventually be removed through expiration or eviction."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--version-checks-during-cache-updates"}>{"Version Checks During Cache Updates"}</h3>
        <p>{"Another approach is to associate a version with the cached value."}</p>
        <p>{"For example:"}</p>
        <pre><code className={"language-json"}>{"{\n    \"movieId\": \"MOV-101\",\n    \"title\": \"The Last Horizon\",\n    \"rating\": 8.7,\n    \"version\": 2\n}\n"}</code></pre>
        <p>{"Before populating the cache, we can check whether the existing cached entry contains a newer version."}</p>
        <p>{"If the incoming value corresponds to Version 1 but the cache already contains Version 2, we shouldn't overwrite it."}</p>
        <p>{"However, simply comparing against the existing cached value is not always sufficient."}</p>
        <p>{"What happens if the cache entry was deleted during invalidation?"}</p>
        <p>{"There is no existing value against which we can compare the incoming version."}</p>
        <p>{"One approach is to maintain a separate version marker or invalidation generation."}</p>
        <pre><code className={"language-text"}>{"Minimum Valid Version: MOV-101 → 2\n"}</code></pre>
        <p>{"An attempt to populate Version 1 can then be rejected even if the movie's cached entry is not available."}</p>
        <p>{"The version marker and cache update should be checked atomically. Otherwise, we might introduce another race condition between checking the version and writing the value."}</p>
        <p>{"In Redis, for example, such conditional operations can be implemented using Lua scripts, provided the involved keys are appropriately colocated when using a cluster."}</p>
        <p>{"These mechanisms also require reliable management of version markers and their lifetimes."}</p>
        <p>{"The appropriate solution depends on whether our application requires strict freshness guarantees or can tolerate temporarily serving stale data."}</p>
        <h2 id={"caching-at-scale-beyond-cache-hits-and-misses--problem-3-what-happens-when-thousands-of-requests-encounter-a-cache-miss-at-the-same-time"}>{"Problem 3: What Happens When Thousands of Requests Encounter a Cache Miss at the Same Time?"}</h2>
        <p>{"Let's assume that a highly anticipated movie has just been released on our platform."}</p>
        <p>{"Its details page receives 20,000 requests per second."}</p>
        <p>{"As long as the movie details are available in the cache, most requests can be served without accessing the database."}</p>
        <p>{"Now, suppose the cache entry expires."}</p>
        <p>{"The next incoming request checks the cache, encounters a cache miss and fetches the movie details from the database."}</p>
        <p>{"But while this request is still fetching the data, thousands of other requests might also encounter a cache miss."}</p>
        <p>{"All of them might independently attempt to fetch the same movie details from the database."}</p>
        <pre><code className={"language-text"}>{"              Popular Movie\n           Cache Entry Expires\n                    |\n       +---------+--+------+---------+\n       |         |         |         |\n       v         v         v         v\n    Request 1 Request 2 Request 3 Request N\n       |         |         |         |\n       +---------+---------+---------+\n                    |\n                    v\n              Movie Database\n"}</code></pre>
        <p>{"Instead of having a single database request populate the cache, we now have a large number of requests fetching the same data concurrently."}</p>
        <p>{"This can cause a sudden spike in database traffic."}</p>
        <p>{"The problem is commonly known as a "}<strong>{"cache stampede"}</strong>{" or the thundering herd problem."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--request-coalescing"}>{"Request Coalescing"}</h3>
        <p>{"One way to solve this problem is to allow only one request to fetch a particular cache key from the database."}</p>
        <p>{"Other requests for the same key wait for the ongoing operation to complete and reuse its result."}</p>
        <pre><code className={"language-text"}>{"Request 1 ----+\n              |\nRequest 2 ----+----> Single Database Read\n              |              |\nRequest 3 ----+              v\n              |        Populate Cache\nRequest N ----+              |\n                             v\n                     Return Shared Result\n"}</code></pre>
        <p>{"This mechanism is also known as single-flight or request coalescing."}</p>
        <p>{"A simplified implementation within a Java service instance might look like this:"}</p>
        <pre><code className={"language-java"}>{"private final ConcurrentHashMap<\n    String, CompletableFuture<Movie>\n> inFlightRequests = new ConcurrentHashMap<>();\n\npublic Movie getMovie(String movieId) {\n\n    String cacheKey = \"movie:\" + movieId;\n\n    Movie cached = cache.get(cacheKey);\n\n    if (cached != null) {\n        return cached;\n    }\n\n    CompletableFuture<Movie> current =\n        new CompletableFuture<>();\n\n    CompletableFuture<Movie> existing =\n        inFlightRequests.putIfAbsent(\n            cacheKey,\n            current\n        );\n\n    if (existing != null) {\n        return existing.join();\n    }\n\n    try {\n        Movie movie = cache.get(cacheKey);\n\n        if (movie == null) {\n\n            movie = movieRepository.findById(movieId);\n\n            if (movie != null) {\n                cache.set(\n                    cacheKey,\n                    movie,\n                    Duration.ofMinutes(10)\n                );\n            }\n        }\n\n        current.complete(movie);\n\n        return movie;\n\n    } catch (RuntimeException ex) {\n\n        current.completeExceptionally(ex);\n        throw ex;\n\n    } finally {\n\n        inFlightRequests.remove(\n            cacheKey,\n            current\n        );\n    }\n}\n"}</code></pre>
        <p>{"Here, we maintain a map of requests that are currently fetching movie details for a particular cache key."}</p>
        <p>{"If another request arrives for the same movie ID, it waits for the existing operation instead of independently querying the database."}</p>
        <p>{"The second cache lookup ensures that we don't unnecessarily query the database if another request has already populated the cache."}</p>
        <p>{"In a production implementation, waiting requests should have bounded deadlines. We should also limit the number of concurrent database fetches for different keys."}</p>
        <p>{"There is another important limitation here."}</p>
        <p>{"This mechanism only coordinates requests within a single application instance."}</p>
        <p>{"If our Movie Catalog Service has 100 instances, each instance might independently make a request to the database."}</p>
        <p>{"Depending on the workload, reducing thousands of requests to around 100 database calls might already be sufficient."}</p>
        <p>{"But what if we need to coordinate these requests across multiple application instances?"}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--distributed-locking"}>{"Distributed Locking"}</h3>
        <p>{"Before fetching the movie details from the database, an application instance can try to acquire a distributed lock corresponding to the cache key."}</p>
        <pre><code className={"language-text"}>{"Lock Key: lock:movie:MOV-101\n"}</code></pre>
        <p>{"The instance that successfully acquires the lock fetches the movie details and populates the cache."}</p>
        <p>{"Other instances wait for a bounded duration and check whether the cached entry has become available."}</p>
        <pre><code className={"language-text"}>{"       Movie Catalog Service Instances\n\n    Instance A     Instance B     Instance C\n         |              |              |\n         +--------------+--------------+\n                        |\n                        v\n                Distributed Lock\n                        |\n                Instance A Acquires\n                        |\n                        v\n                  Movie Database\n                        |\n                        v\n                   Populate Cache\n"}</code></pre>
        <p>{"However, introducing a distributed lock brings its own set of challenges."}</p>
        <ul>
          <li>{"What happens if the instance holding the lock crashes?"}</li>
          <li>{"What happens if the lock expires before the database operation completes?"}</li>
          <li>{"Can an older lock owner overwrite the value written by a newer owner?"}</li>
          <li>{"How do we ensure that an instance releases only the lock it acquired?"}</li>
        </ul>
        <p>{"We can associate an expiration time and a unique ownership token with the lock."}</p>
        <p>{"For example, Redis supports acquiring a lock using an operation such as:"}</p>
        <pre><code className={"language-text"}>{"SET lock:movie:MOV-101 unique-token NX PX 5000\n"}</code></pre>
        <p>{"The lock is acquired only if the key doesn't already exist, and it automatically expires after the specified duration."}</p>
        <p>{"When releasing the lock, we should atomically verify that the ownership token matches before deleting the lock."}</p>
        <p>{"However, a lock expiration can still allow multiple instances to perform the same operation."}</p>
        <p>{"If correctness depends on preventing stale writes, we might also need version checks or fencing mechanisms."}</p>
        <p>{"For our movie catalog, occasional duplicate database reads might be acceptable, provided the database can handle the load."}</p>
        <p>{"Hence, distributed locking should be introduced only when simpler mechanisms such as local request coalescing aren't sufficient."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--refreshing-the-cache-before-expiration"}>{"Refreshing the Cache Before Expiration"}</h3>
        <p>{"Instead of waiting for a popular cache entry to expire, we can refresh it in the background before expiration."}</p>
        <p>{"For example, assume that the cached movie details have a TTL of 10 minutes."}</p>
        <p>{"After 8 minutes, an incoming request can trigger an asynchronous refresh while continuing to serve the existing movie details."}</p>
        <pre><code className={"language-text"}>{"0 minutes       8 minutes        10 minutes\n    |                |                |\n    v                v                v\nCache Created    Refresh Begins    Hard Expiry\n    |                |\n    +----------------+\n      Serve Cached Data\n"}</code></pre>
        <p>{"This reduces the number of requests that encounter an actual cache miss."}</p>
        <p>{"We should ensure that the refresh operation itself is coalesced so that multiple requests don't independently trigger the same refresh."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--stale-while-revalidate"}>{"Stale-While-Revalidate"}</h3>
        <p>{"Another approach is to allow cached data to remain available for a limited period while a background process refreshes it."}</p>
        <p>{"We can maintain two expiration thresholds:"}</p>
        <ul>
          <li><strong>{"Soft TTL:"}</strong>{" After this duration, the cached entry becomes eligible for refresh."}</li>
          <li><strong>{"Hard TTL:"}</strong>{" After this duration, the existing cached value should no longer be served."}</li>
        </ul>
        <pre><code className={"language-text"}>{"     Fresh Data          Stale but Serveable\n          |                       |\n          v                       v\n    +-------------+-----------------------+\n    |   0 - 8 min |      8 - 10 min       |\n    +-------------+-----------------------+\n                  ^                       ^\n               Soft TTL                Hard TTL\n"}</code></pre>
        <p>{"When a request arrives after the soft TTL, we can return the existing movie details and trigger a background refresh."}</p>
        <p>{"Once the hard TTL is reached, the application must fetch or wait for fresh data, or return an appropriate failure response."}</p>
        <p>{"For example, serving a slightly outdated movie rating while refreshing it in the background might be acceptable."}</p>
        <p>{"However, we should evaluate the business requirements before serving stale metadata for a movie that has been removed from the catalog."}</p>
        <h2 id={"caching-at-scale-beyond-cache-hits-and-misses--problem-4-what-if-users-keep-requesting-data-that-doesn-t-exist"}>{"Problem 4: What if Users Keep Requesting Data That Doesn't Exist?"}</h2>
        <p>{"Let's assume that a user requests details of a movie that doesn't exist in our system."}</p>
        <pre><code className={"language-text"}>{"GET /movies/MOV-99999\n"}</code></pre>
        <p>{"Since the movie isn't available in the cache, the Movie Catalog Service queries the database."}</p>
        <p>{"The database returns no result."}</p>
        <p>{"If we don't cache this result, every subsequent request for the same nonexistent movie will again reach the database."}</p>
        <p>{"Now, imagine thousands of such requests due to incorrect links, outdated references or malicious traffic."}</p>
        <p>{"Our cache doesn't protect the database because the requested movie doesn't exist."}</p>
        <p>{"This problem is commonly referred to as "}<strong>{"cache penetration"}</strong>{"."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--negative-caching"}>{"Negative Caching"}</h3>
        <p>{"Instead of caching only successful responses, we can also cache the fact that a particular resource doesn't exist."}</p>
        <pre><code className={"language-text"}>{"Key: movie:MOV-99999\n\nValue: NOT_FOUND\n\nTTL: 30 seconds\n"}</code></pre>
        <p>{"Subsequent requests for the same movie ID can immediately return a not-found response without querying the database."}</p>
        <p>{"However, what happens if the movie is added to the catalog shortly after we cache the not-found response?"}</p>
        <p>{"The application might continue returning an incorrect not-found result until the cache entry expires."}</p>
        <p>{"Hence, negative cache entries should generally have a shorter TTL."}</p>
        <p>{"We can also explicitly invalidate the negative cache entry whenever a new movie is added."}</p>
        <p>{"Another important consideration here is that we should distinguish between a genuine not-found result and a temporary database failure."}</p>
        <p>{"If the database request times out, we shouldn't populate the cache with a "}<code>{"NOT_FOUND"}</code>{" value."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--using-a-bloom-filter"}>{"Using a Bloom Filter"}</h3>
        <p>{"Negative caching helps when the same nonexistent movie IDs are requested repeatedly."}</p>
        <p>{"But what if the requests contain a large number of different nonexistent movie IDs?"}</p>
        <p>{"Caching each of them might consume significant memory while still allowing the initial database requests to occur."}</p>
        <p>{"One approach is to use a Bloom filter."}</p>
        <p>{"A Bloom filter is a probabilistic data structure that helps determine whether an element might be present in a set."}</p>
        <p>{"For our application, we can maintain a Bloom filter containing the IDs of movies available in the catalog."}</p>
        <pre><code className={"language-text"}>{"                Incoming Movie ID\n                        |\n                        v\n                   Bloom Filter\n                   /           \\\n                  /             \\\n        Definitely Absent    Possibly Present\n               |                     |\n               v                     v\n           Return 404          Check Cache\n                                      |\n                                   Cache Miss\n                                      |\n                                      v\n                                Movie Database\n"}</code></pre>
        <p>{"A correctly maintained standard Bloom filter can produce false positives, but not false negatives for elements that have been inserted into it."}</p>
        <p>{"If the filter tells us that a movie might exist, we still need to check the cache or database."}</p>
        <p>{"If it tells us that the movie definitely doesn't exist, we can avoid the database lookup, provided the filter accurately represents the current catalog."}</p>
        <p>{"However, keeping the Bloom filter updated is important."}</p>
        <p>{"If a newly added movie hasn't been inserted into the filter yet, relying exclusively on the filter might incorrectly reject a valid request."}</p>
        <p>{"A standard Bloom filter also doesn't directly support deleting individual elements. We might need periodic rebuilding or a different variant of the data structure."}</p>
        <p>{"Hence, we need to design how additions, deletions and filter synchronization are handled before using it in the request path."}</p>
        <p>{"Input validation and rate limiting can further help protect our system from excessive requests for invalid movie IDs."}</p>
        <h2 id={"caching-at-scale-beyond-cache-hits-and-misses--problem-5-what-if-a-large-number-of-cache-entries-expire-together"}>{"Problem 5: What if a Large Number of Cache Entries Expire Together?"}</h2>
        <p>{"Let's assume that our Movie Catalog Service preloads thousands of popular movies into the cache when it starts."}</p>
        <p>{"All these cache entries are configured with a TTL of 10 minutes."}</p>
        <p>{"What happens after 10 minutes?"}</p>
        <p>{"A large number of cache entries expire around the same time."}</p>
        <p>{"Incoming requests for different movies now start reaching the database."}</p>
        <p>{"Unlike a cache stampede, where multiple requests are trying to populate the same cache key, this scenario involves a large number of cache keys becoming unavailable simultaneously."}</p>
        <p>{"This is commonly referred to as a "}<strong>{"cache avalanche"}</strong>{"."}</p>
        <p>{"A similar situation can occur when an entire cache cluster becomes unavailable."}</p>
        <pre><code className={"language-text"}>{"Before Expiration\n\nRequests -----> Cache -----> Small Database Load\n\n\nAfter Expiration\n\nRequests -----> Cache Misses -----> Large Database Load\n"}</code></pre>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--adding-randomness-to-ttl"}>{"Adding Randomness to TTL"}</h3>
        <p>{"One way to prevent multiple entries from expiring simultaneously is to introduce randomness into their expiration times."}</p>
        <p>{"Instead of assigning a fixed TTL of 10 minutes to every entry, we can assign a TTL between 8 and 10 minutes."}</p>
        <pre><code className={"language-java"}>{"long baseTtl = 480;\n\nlong jitter = ThreadLocalRandom.current()\n    .nextLong(121);\n\ncache.set(\n    cacheKey,\n    movie,\n    Duration.ofSeconds(baseTtl + jitter)\n);\n"}</code></pre>
        <p>{"Now, different movie details expire at different times."}</p>
        <p>{"This helps distribute cache misses over a larger time window rather than generating a sudden spike in database traffic."}</p>
        <p>{"The maximum TTL should remain within the acceptable freshness requirements of our application."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--cache-warming"}>{"Cache Warming"}</h3>
        <p>{"For frequently accessed movies, we can proactively populate the cache before they receive significant traffic."}</p>
        <p>{"For example, if a highly anticipated movie is scheduled to be released on Friday, we can populate its details in the cache before users start browsing the newly released movies section."}</p>
        <p>{"Cache warming can also be useful:"}</p>
        <ul>
          <li>{"Before an expected traffic spike."}</li>
          <li>{"While bringing new infrastructure into service."}</li>
          <li>{"During a gradual cache cluster replacement."}</li>
          <li>{"Before promoting a popular collection of movies."}</li>
        </ul>
        <p>{"However, cache warming should also be rate-limited."}</p>
        <p>{"Loading thousands of movie details simultaneously might overload the database even before the actual user traffic arrives."}</p>
        <p>{"Other mechanisms such as request coalescing, background refresh and bounded database concurrency can further help reduce the impact of a cache avalanche."}</p>
        <p>{"Let's summarize the differences between the three problems discussed so far."}</p>
        <div className={"table-scroll"}>
          <table>
            <thead>
              <tr>
                <th>{"Problem"}</th>
                <th>{"Scenario"}</th>
                <th>{"Possible Solutions"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{"Cache Stampede"}</td>
                <td>{"Many requests miss the same cache key"}</td>
                <td>{"Request coalescing, distributed locks, background refresh"}</td>
              </tr>
              <tr>
                <td>{"Cache Penetration"}</td>
                <td>{"Requests access nonexistent data"}</td>
                <td>{"Negative caching, Bloom filters, input validation"}</td>
              </tr>
              <tr>
                <td>{"Cache Avalanche"}</td>
                <td>{"Multiple entries expire together or the cache becomes unavailable"}</td>
                <td>{"TTL jitter, cache warming, failover, load protection"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h2 id={"caching-at-scale-beyond-cache-hits-and-misses--problem-6-how-do-we-decide-which-data-should-be-removed-from-the-cache"}>{"Problem 6: How Do We Decide Which Data Should Be Removed From the Cache?"}</h2>
        <p>{"Caches generally have a limited amount of memory."}</p>
        <p>{"As users browse more movies, the number of entries stored in our cache keeps increasing."}</p>
        <p>{"Eventually, we might not have enough memory to store new entries."}</p>
        <p>{"We need a mechanism to determine which existing entries should be removed to make space for new ones."}</p>
        <p>{"This is known as cache eviction."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--least-recently-used-lru"}>{"Least Recently Used (LRU)"}</h3>
        <p>{"In this approach, the cache removes the entry that hasn't been accessed for the longest duration."}</p>
        <p>{"Consider a cache that can store details of three movies:"}</p>
        <pre><code className={"language-text"}>{"Most Recently Used          Least Recently Used\n\n    Movie A       Movie B       Movie C\n"}</code></pre>
        <p>{"If a request for Movie D arrives and the cache is full, Movie C is removed."}</p>
        <pre><code className={"language-text"}>{"Most Recently Used          Least Recently Used\n\n    Movie D       Movie A       Movie B\n"}</code></pre>
        <p>{"LRU works well when recently accessed data is likely to be accessed again."}</p>
        <p>{"However, consider a crawler that sequentially requests details of thousands of different movies."}</p>
        <p>{"These movies might not be requested again, but they could evict frequently accessed movie details from the cache."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--least-frequently-used-lfu"}>{"Least Frequently Used (LFU)"}</h3>
        <p>{"In this approach, the cache removes entries that have been accessed less frequently."}</p>
        <pre><code className={"language-text"}>{"Movie A: 100 accesses\n\nMovie B:  50 accesses\n\nMovie C:   2 accesses\n"}</code></pre>
        <p>{"If the cache needs to make room for a new entry, Movie C would be a candidate for eviction."}</p>
        <p>{"LFU can be useful for workloads where certain movies remain popular over a longer duration."}</p>
        <p>{"However, a movie that was extremely popular several months ago might continue occupying the cache even when users are no longer frequently accessing its details."}</p>
        <p>{"Hence, practical LFU implementations might use frequency decay or other approximations to account for changing access patterns."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--fifo-and-other-policies"}>{"FIFO and Other Policies"}</h3>
        <p>{"Another approach is First In, First Out, where the oldest inserted entry is removed irrespective of its access pattern."}</p>
        <p>{"While simpler, this might not be suitable for workloads with frequently accessed long-lived data."}</p>
        <p>{"Some caching systems also support random eviction or policies that consider the remaining expiration time of entries."}</p>
        <div className={"table-scroll"}>
          <table>
            <thead>
              <tr>
                <th>{"Eviction Policy"}</th>
                <th>{"Basis for Eviction"}</th>
                <th>{"Suitable Workload"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{"LRU"}</td>
                <td>{"Most recent access"}</td>
                <td>{"Frequently changing working sets"}</td>
              </tr>
              <tr>
                <td>{"LFU"}</td>
                <td>{"Access frequency"}</td>
                <td>{"Movies with relatively stable popularity"}</td>
              </tr>
              <tr>
                <td>{"FIFO"}</td>
                <td>{"Insertion order"}</td>
                <td>{"Simpler workloads"}</td>
              </tr>
              <tr>
                <td>{"TTL-based"}</td>
                <td>{"Remaining expiration time"}</td>
                <td>{"Workloads with expiring cache entries"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>{"One important thing to understand is that expiration and eviction are different mechanisms."}</p>
        <p><strong>{"Expiration"}</strong>{" invalidates a cache entry because its configured lifetime has ended."}</p>
        <p><strong>{"Eviction"}</strong>{" removes a cache entry because the cache needs to reclaim resources."}</p>
        <p>{"An entry can be evicted even before its TTL expires."}</p>
        <p>{"Hence, we shouldn't assume that a cached entry will necessarily remain available throughout its configured TTL."}</p>
        <h2 id={"caching-at-scale-beyond-cache-hits-and-misses--problem-7-what-if-a-single-cache-server-is-not-enough"}>{"Problem 7: What if a Single Cache Server Is Not Enough?"}</h2>
        <p>{"So far, we have assumed that the cache can handle the traffic generated by our application."}</p>
        <p>{"But what happens as the number of movies in our catalog and the incoming request traffic continue to increase?"}</p>
        <p>{"A single cache server might not have sufficient memory or processing capacity to handle all the data and traffic."}</p>
        <p>{"We can distribute cached entries across multiple cache servers."}</p>
        <p>{"This is known as cache sharding."}</p>
        <pre><code className={"language-text"}>{"               Movie Catalog Service\n                         |\n                         v\n                   Key Routing\n                         |\n           +-------------+-------------+\n           |             |             |\n           v             v             v\n        Cache A       Cache B       Cache C\n        Movies        Movies        Movies\n        1, 4, 7       2, 5, 8       3, 6, 9\n"}</code></pre>
        <p>{"A routing mechanism determines which cache server should store a particular key."}</p>
        <p>{"One simple approach is to use a hash of the cache key."}</p>
        <pre><code className={"language-java"}>{"int serverIndex =\n    Math.floorMod(key.hashCode(), serverCount);\n"}</code></pre>
        <p>{"For a fixed number of cache servers, this can help distribute keys across different servers."}</p>
        <p>{"But what happens when we add another cache server?"}</p>
        <p>{"The value of "}<code>{"serverCount"}</code>{" changes, which can cause a large percentage of existing keys to be mapped to different servers."}</p>
        <p>{"Even though the data is still present in the original caches, requests might now be routed to different cache servers and result in cache misses."}</p>
        <p>{"This can lead to a sudden increase in database traffic."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--consistent-hashing"}>{"Consistent Hashing"}</h3>
        <p>{"Consistent hashing helps reduce the number of keys that need to be remapped when a server is added or removed."}</p>
        <p>{"Instead of calculating the server using a simple modulo operation, servers and keys are mapped to positions on a hash ring."}</p>
        <p>{"Each key is assigned to a server based on its position on the ring."}</p>
        <pre><code className={"language-text"}>{"                    Cache A\n                       |\n                 .-----------.\n               /               \\\n              /                 \\\n         Cache C                 Cache B\n              \\                 /\n               \\               /\n                 '-----------'\n"}</code></pre>
        <p>{"When another cache server is introduced, only a portion of the keys need to be reassigned."}</p>
        <p>{"Virtual nodes can also be introduced to help distribute the keys more evenly and accommodate servers with different capacities."}</p>
        <p>{"Different distributed caching systems implement partitioning differently."}</p>
        <p>{"For example, Redis Cluster divides the keyspace into 16,384 hash slots. These slots are distributed across cluster nodes and can be migrated when nodes are added or removed."}</p>
        <p>{"The underlying objective is the same: distribute data and traffic without unnecessarily remapping the entire cache whenever infrastructure changes."}</p>
        <p>{"However, distributing keys uniformly doesn't necessarily mean that the request traffic will also be distributed uniformly."}</p>
        <h2 id={"caching-at-scale-beyond-cache-hits-and-misses--problem-8-what-if-one-cache-key-receives-a-large-percentage-of-the-traffic"}>{"Problem 8: What if One Cache Key Receives a Large Percentage of the Traffic?"}</h2>
        <p>{"Let's consider a scenario where a new season of a highly anticipated TV show has just been released."}</p>
        <p>{"Our application receives 100,000 requests per second, and 60,000 of these requests are for the details of the same TV show."}</p>
        <p>{"Assume that we have three cache shards."}</p>
        <pre><code className={"language-text"}>{"                Incoming Requests\n                       |\n          +------------+------------+\n          |            |            |\n          v            v            v\n       Cache A      Cache B      Cache C\n        20K/s        60K/s        20K/s\n                       |\n                       v\n                Popular TV Show\n"}</code></pre>
        <p>{"Even though our cache keys are distributed across multiple servers, requests for a particular key continue reaching the same cache server."}</p>
        <p>{"This can overload one cache shard while other shards still have sufficient capacity available."}</p>
        <p>{"This is commonly referred to as the "}<strong>{"hot key problem"}</strong>{"."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--can-adding-more-cache-shards-solve-this-problem"}>{"Can Adding More Cache Shards Solve This Problem?"}</h3>
        <p>{"Not necessarily."}</p>
        <p>{"Adding more cache shards helps distribute different keys across multiple servers."}</p>
        <p>{"However, the requests for a particular key are still routed to the shard responsible for storing that key."}</p>
        <p>{"Hence, we need a different mechanism to distribute the traffic for a single popular key."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--local-caching"}>{"Local Caching"}</h3>
        <p>{"One way to handle frequently accessed movie details is to introduce an in-memory cache within each Movie Catalog Service instance."}</p>
        <pre><code className={"language-text"}>{"          Movie Catalog Service Instances\n\n       +-----------+      +-----------+\n       | Instance A|      | Instance B|\n       | Local L1  |      | Local L1  |\n       +-----+-----+      +-----+-----+\n             |                  |\n             +--------+---------+\n                      |\n                      v\n                Distributed Cache\n                       L2\n                      |\n                      v\n                 Movie Database\n"}</code></pre>
        <p>{"The application first checks its local cache."}</p>
        <p>{"If the entry isn't available, it checks the distributed cache."}</p>
        <p>{"If the distributed cache also doesn't contain the entry, the application fetches the movie details from the database."}</p>
        <p>{"Since local cache lookups don't require a network call, they can further reduce latency."}</p>
        <p>{"More importantly, requests for the popular TV show can be served by local caches across multiple application instances rather than being directed to a single distributed cache shard."}</p>
        <p>{"For example, assume that our Movie Catalog Service has 100 instances."}</p>
        <p>{"If the 60,000 requests per second are evenly distributed across these instances, each instance would handle approximately 600 requests per second for that TV show."}</p>
        <p>{"Once the corresponding movie details are available in their local caches, a large percentage of these requests wouldn't even need to reach the distributed cache."}</p>
        <p>{"However, local caches introduce another consistency challenge."}</p>
        <p>{"What happens when the movie details are updated?"}</p>
        <p>{"Even if we invalidate the entry in the distributed cache, the corresponding entries within individual application instances might still remain available."}</p>
        <p>{"We might need to use:"}</p>
        <ul>
          <li>{"Short TTLs for local cache entries."}</li>
          <li>{"Version-based cache keys."}</li>
          <li>{"Invalidation notifications propagated to all relevant instances."}</li>
        </ul>
        <p>{"If we use Kafka for local cache invalidation, having all the application instances in the same consumer group wouldn't broadcast each invalidation event to every instance."}</p>
        <p>{"We would need an appropriate fan-out mechanism or independent subscriptions."}</p>
        <p>{"Hence, introducing additional caching layers improves performance but also increases the complexity of maintaining cache consistency."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--replicating-popular-entries"}>{"Replicating Popular Entries"}</h3>
        <p>{"Another approach is to maintain multiple copies of frequently accessed data across different cache nodes."}</p>
        <p>{"Read requests can then be distributed across those copies."}</p>
        <p>{"However, replicating data increases memory consumption and makes cache invalidation more complicated."}</p>
        <p>{"Read replicas might also return stale values depending on the replication mechanism."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--using-a-cdn"}>{"Using a CDN"}</h3>
        <p>{"For publicly accessible movie posters, thumbnails and promotional images, we can use a Content Delivery Network."}</p>
        <p>{"Instead of every request reaching our application or underlying image storage, the image can be cached at geographically distributed edge locations."}</p>
        <p>{"For example, a user in Singapore and a user in London might receive the same movie poster from different CDN locations."}</p>
        <pre><code className={"language-text"}>{"       Users in Asia          Users in Europe\n              |                      |\n              v                      v\n        CDN Location A         CDN Location B\n              |                      |\n              +----------+-----------+\n                         |\n                         v\n                    Image Origin\n"}</code></pre>
        <p>{"This reduces both the latency experienced by users and the traffic reaching our origin infrastructure."}</p>
        <p>{"A CDN is particularly useful for resources that are:"}</p>
        <ul>
          <li>{"Publicly accessible."}</li>
          <li>{"Frequently requested."}</li>
          <li>{"Relatively static."}</li>
          <li>{"Served to users across multiple geographical locations."}</li>
        </ul>
        <p>{"Versioned URLs can make caching such resources easier."}</p>
        <p>{"For example:"}</p>
        <pre><code className={"language-text"}>{"/posters/MOV-101-v1.jpg\n\n/posters/MOV-101-v2.jpg\n"}</code></pre>
        <p>{"Whenever the movie poster is updated, a new versioned URL can be associated with the movie's metadata."}</p>
        <p>{"The old poster can continue being cached without affecting requests for the new version."}</p>
        <p>{"However, if an image needs to be removed, we might need explicit CDN invalidation, shorter cache lifetimes or additional access controls."}</p>
        <p>{"It is also important to distinguish public movie metadata and images from personalized or restricted resources."}</p>
        <p>{"For our application, we are focusing on public catalog information. Personalized watchlists, viewing entitlements and playback authorization would require separate caching and consistency considerations."}</p>
        <h2 id={"caching-at-scale-beyond-cache-hits-and-misses--problem-9-what-if-the-cache-itself-becomes-unavailable"}>{"Problem 9: What if the Cache Itself Becomes Unavailable?"}</h2>
        <p>{"So far, we have discussed how caching helps reduce database traffic."}</p>
        <p>{"Let's revisit our earlier example."}</p>
        <pre><code className={"language-text"}>{"Incoming Requests:        100,000/sec\n\nRequests Served by Cache:  95,000/sec\n\nRequests Reaching DB:       5,000/sec\n"}</code></pre>
        <p>{"Now, assume that our entire distributed cache becomes unavailable."}</p>
        <p>{"If we simply bypass the cache for every incoming request, the database might suddenly receive 100,000 requests per second."}</p>
        <p>{"This is 20 times the traffic it was previously handling."}</p>
        <p>{"Even though caching is often introduced as a performance optimization, our application might have become dependent on the cache for handling its normal workload."}</p>
        <p>{"Simply falling back to the database might cause another production outage."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--how-can-we-handle-this-2"}>{"How Can We Handle This?"}</h3>
        <p>{"We can introduce multiple mechanisms to reduce the impact of a cache outage."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--1-cache-replication-and-failover"}>{"1. Cache Replication and Failover"}</h3>
        <p>{"We can maintain replicas so that another cache node can take over if a primary node becomes unavailable."}</p>
        <p>{"This reduces the impact of individual node failures."}</p>
        <p>{"However, it doesn't eliminate the possibility of a complete cluster outage or data loss."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--2-local-cache-fallback"}>{"2. Local Cache Fallback"}</h3>
        <p>{"If the distributed cache is unavailable, previously cached movie details from the local cache can continue being served wherever acceptable."}</p>
        <p>{"This allows a percentage of requests to be processed without reaching the database."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--3-rate-limited-database-fallback"}>{"3. Rate-Limited Database Fallback"}</h3>
        <p>{"Instead of forwarding all incoming cache misses to the database, we can limit the number of concurrent database requests."}</p>
        <p>{"Additional requests can be rejected or delayed within bounded limits."}</p>
        <p>{"For example, if our database can sustainably handle 10,000 read requests per second, we shouldn't allow unrestricted fallback traffic of 100,000 requests per second."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--4-circuit-breaker"}>{"4. Circuit Breaker"}</h3>
        <p>{"If the distributed cache is unavailable, repeatedly waiting for cache lookups to time out can increase request latency and resource utilization."}</p>
        <p>{"A circuit breaker can temporarily prevent requests from being sent to the unhealthy cache dependency."}</p>
        <p>{"During this period, the application can use the local cache or a controlled database fallback."}</p>
        <p>{"We discussed similar mechanisms while designing resilient microservices."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--5-request-coalescing"}>{"5. Request Coalescing"}</h3>
        <p>{"Multiple requests for the same movie can share a single database lookup, reducing duplicate work during the outage."}</p>
        <p>{"This is particularly useful for popular movies that continue receiving a large percentage of the traffic."}</p>
        <h3 id={"caching-at-scale-beyond-cache-hits-and-misses--6-graceful-degradation"}>{"6. Graceful Degradation"}</h3>
        <p>{"Instead of making the entire movie browsing experience unavailable, we might temporarily serve previously cached public movie metadata where the business requirements allow it."}</p>
        <p>{"For example, displaying a slightly outdated movie rating might be better than returning an error for the complete movie details page."}</p>
        <p>{"We might also temporarily omit nonessential sections such as trending recommendations if generating them would put additional load on the database."}</p>
        <p>{"We should also consider how the cache recovers after an outage."}</p>
        <p>{"If the cache becomes available again but doesn't contain any of the previous entries, unrestricted traffic might continue reaching the database until the cache is repopulated."}</p>
        <p>{"This is why controlled cache warming and request coalescing are useful during recovery as well."}</p>
        <h2 id={"caching-at-scale-beyond-cache-hits-and-misses--monitoring-and-observability"}>{"Monitoring and Observability"}</h2>
        <p>{"Introducing a cache can significantly reduce response times and database traffic."}</p>
        <p>{"But how do we determine whether the cache is actually improving the performance of our application?"}</p>
        <p>{"One of the most commonly monitored metrics is the cache hit ratio."}</p>
        <pre><code className={"language-text"}>{"Cache Hit Ratio = Cache Hits / Total Cache Lookups\n"}</code></pre>
        <p>{"A higher cache hit ratio generally indicates that a larger percentage of requests are being served from the cache."}</p>
        <p>{"However, cache hit ratio alone isn't sufficient."}</p>
        <p>{"For example, our application might have a cache hit ratio of 99%, but if it receives one million requests per second, the remaining 1% still represents 10,000 cache misses per second."}</p>
        <p>{"Depending on our request coalescing and fallback mechanisms, these misses could translate into a significant number of database queries."}</p>
        <p>{"Similarly, our application might have a high overall cache hit ratio while a particular cache shard is overloaded due to a hot key."}</p>
        <p>{"Some important metrics we should monitor include:"}</p>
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
                <td>{"Cache Hit Ratio"}</td>
                <td>{"Percentage of successful cache lookups"}</td>
              </tr>
              <tr>
                <td>{"Cache Miss Rate"}</td>
                <td>{"Number of requests not served from cache"}</td>
              </tr>
              <tr>
                <td>{"Cache Lookup Latency"}</td>
                <td>{"Time taken for cache operations"}</td>
              </tr>
              <tr>
                <td>{"Memory Utilization"}</td>
                <td>{"Identifies memory saturation"}</td>
              </tr>
              <tr>
                <td>{"Eviction Rate"}</td>
                <td>{"Indicates entries removed due to memory pressure"}</td>
              </tr>
              <tr>
                <td>{"Expiration Rate"}</td>
                <td>{"Indicates entries reaching their TTL"}</td>
              </tr>
              <tr>
                <td>{"Cache Error Rate"}</td>
                <td>{"Identifies unsuccessful cache operations"}</td>
              </tr>
              <tr>
                <td>{"Per-Shard Traffic"}</td>
                <td>{"Identifies uneven traffic distribution"}</td>
              </tr>
              <tr>
                <td>{"Hot Key Frequency"}</td>
                <td>{"Identifies excessively accessed keys"}</td>
              </tr>
              <tr>
                <td>{"Replication Lag"}</td>
                <td>{"Indicates delays between primary and replicas"}</td>
              </tr>
              <tr>
                <td>{"Cache Invalidation Lag"}</td>
                <td>{"Measures delay in propagating movie metadata updates"}</td>
              </tr>
              <tr>
                <td>{"Database Read Rate"}</td>
                <td>{"Measures the actual reduction in database traffic"}</td>
              </tr>
              <tr>
                <td>{"Cache Refresh Failure Rate"}</td>
                <td>{"Identifies unsuccessful background refresh operations"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>{"For applications with multiple caching layers, we should monitor each layer independently."}</p>
        <p>{"For example, a high CDN hit ratio doesn't necessarily mean that our distributed cache is performing efficiently."}</p>
        <p>{"Similarly, the local cache might be absorbing most of the traffic while the distributed cache handles relatively few requests."}</p>
        <p>{"We should also monitor business-level metrics such as:"}</p>
        <ul>
          <li>{"Movie details page latency."}</li>
          <li>{"Time taken for updated movie metadata to become visible to users."}</li>
          <li>{"Percentage of requests serving stale movie details."}</li>
          <li>{"Time taken for removed movies to disappear from discovery results."}</li>
          <li>{"Time taken to recover normal catalog performance after a cache outage."}</li>
        </ul>
        <p>{"These metrics help us understand whether caching is improving the user experience without compromising the correctness and reliability of our application."}</p>
        <h2 id={"caching-at-scale-beyond-cache-hits-and-misses--putting-everything-together"}>{"Putting Everything Together"}</h2>
        <p>{"Let's revisit the architecture of our movie streaming application after introducing the different mechanisms discussed above."}</p>
        <pre><code className={"language-text"}>{"                          Users\n                            |\n                            v\n                      CDN / Edge Cache\n                            |\n                         Cache Miss\n                            |\n                            v\n                   Movie Catalog Service\n                            |\n                            v\n                      Local Cache (L1)\n                            |\n                         Cache Miss\n                            |\n                            v\n                  Distributed Cache (L2)\n                            |\n                         Cache Miss\n                            |\n                            v\n                 Request Coalescing Layer\n                            |\n                            v\n                      Movie Database\n"}</code></pre>
        <p>{"For publicly cacheable movie metadata, the CDN can optionally cache API responses based on appropriate cache-control policies."}</p>
        <p>{"For posters and thumbnails, the CDN can fetch images directly from the configured image origin."}</p>
        <pre><code className={"language-text"}>{"                    Movie Posters\n                     and Images\n                          |\n                          v\n                     CDN Cache\n                          |\n                       Cache Miss\n                          |\n                          v\n                   Image Origin Store\n"}</code></pre>
        <p>{"The local cache reduces network calls and helps distribute requests for frequently accessed movie details."}</p>
        <p>{"The distributed cache reduces the load on the Movie Database and allows multiple application instances to reuse cached entries."}</p>
        <p>{"We also need a mechanism to propagate movie metadata updates across the different caching layers."}</p>
        <pre><code className={"language-text"}>{"                Catalog Admin Service\n                          |\n                          v\n                 Database Transaction\n                          |\n                   +------+------+\n                   |             |\n                   v             v\n             Movie Database    Outbox\n                                 |\n                                 v\n                          Event Publisher\n                                 |\n                                 v\n                               Kafka\n                                 |\n                                 v\n                        Cache Invalidation\n                             Service\n                                 |\n             +-------------------+-------------------+\n             |                   |                   |\n             v                   v                   v\n         CDN Purge         Distributed Cache      Local Cache\n       (If Required)         Invalidation         Invalidation\n"}</code></pre>
        <p>{"Depending on the type of data, we can use different caching policies."}</p>
        <div className={"table-scroll"}>
          <table>
            <thead>
              <tr>
                <th>{"Data Type"}</th>
                <th>{"Possible Caching Strategy"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{"Movie posters and thumbnails"}</td>
                <td>{"Versioned URLs with long CDN TTLs"}</td>
              </tr>
              <tr>
                <td>{"Movie title, cast and description"}</td>
                <td>{"Cache-aside with TTL and invalidation"}</td>
              </tr>
              <tr>
                <td>{"Movie ratings"}</td>
                <td>{"Shorter TTL or background refresh"}</td>
              </tr>
              <tr>
                <td>{"Trending movie lists"}</td>
                <td>{"Short TTL and periodic refresh"}</td>
              </tr>
              <tr>
                <td>{"Frequently accessed movie details"}</td>
                <td>{"Local and distributed caching"}</td>
              </tr>
              <tr>
                <td>{"Newly released popular movies"}</td>
                <td>{"Proactive cache warming"}</td>
              </tr>
              <tr>
                <td>{"Removed movies"}</td>
                <td>{"Explicit invalidation across affected layers"}</td>
              </tr>
              <tr>
                <td>{"Nonexistent movie IDs"}</td>
                <td>{"Negative caching with short TTL"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>{"Let's summarize the problems and mechanisms we have discussed."}</p>
        <div className={"table-scroll"}>
          <table>
            <thead>
              <tr>
                <th>{"Problem"}</th>
                <th>{"Possible Solution"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{"Cache contains outdated movie details"}</td>
                <td>{"TTL and cache invalidation"}</td>
              </tr>
              <tr>
                <td>{"Database update succeeds but invalidation fails"}</td>
                <td>{"Event-driven invalidation with Transactional Outbox"}</td>
              </tr>
              <tr>
                <td>{"Concurrent reads and writes populate stale data"}</td>
                <td>{"Versioned keys and atomic version checks"}</td>
              </tr>
              <tr>
                <td>{"Multiple requests miss the same key"}</td>
                <td>{"Request coalescing"}</td>
              </tr>
              <tr>
                <td>{"Frequently accessed data expires"}</td>
                <td>{"Background refresh and stale-while-revalidate"}</td>
              </tr>
              <tr>
                <td>{"Requests access nonexistent movie IDs"}</td>
                <td>{"Negative caching and Bloom filters"}</td>
              </tr>
              <tr>
                <td>{"Multiple cache entries expire simultaneously"}</td>
                <td>{"TTL jitter and controlled cache warming"}</td>
              </tr>
              <tr>
                <td>{"Cache reaches its memory limit"}</td>
                <td>{"Eviction policies"}</td>
              </tr>
              <tr>
                <td>{"Single cache server cannot handle the workload"}</td>
                <td>{"Cache sharding"}</td>
              </tr>
              <tr>
                <td>{"A single key receives excessive traffic"}</td>
                <td>{"Local caching, replication and CDN"}</td>
              </tr>
              <tr>
                <td>{"Cache becomes unavailable"}</td>
                <td>{"Failover and bounded database fallback"}</td>
              </tr>
              <tr>
                <td>{"Cache behaviour is difficult to understand"}</td>
                <td>{"Metrics and observability"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>{"There is no single caching strategy that solves all these problems."}</p>
        <p>{"The appropriate design depends on factors such as access patterns, data size, update frequency, acceptable staleness and the capacity of the underlying systems."}</p>
        <h2 id={"caching-at-scale-beyond-cache-hits-and-misses--conclusion"}>{"Conclusion"}</h2>
        <p>{"Caching is often introduced into a system with the objective of reducing latency and improving performance."}</p>
        <p>{"However, as the system scales, caching becomes more than just a performance optimization."}</p>
        <p>{"It influences the consistency of our data, the availability of our application and the load experienced by downstream systems."}</p>
        <p>{"Introducing multiple caching layers can help us serve millions of requests efficiently, but it also makes cache invalidation and failure recovery more complicated."}</p>
        <p>{"One of the important questions while designing a caching solution is not just how much traffic the cache can handle. We should also understand what happens when the cache is empty, when the data changes or when the cache itself becomes unavailable."}</p>
        <p>{"A well-designed caching system should improve performance under normal circumstances without compromising the correctness and reliability of the application when things go wrong."}</p>
      </div>
      <div className={"article-original"}>
        {"Also available on "}
        <a href={"https://radhikanarang.hashnode.dev/caching-at-scale-beyond-cache-hits-and-misses"} rel={"noopener"} target={"_blank"}>{"Hashnode ↗"}</a>
      </div>
      <a className={"article-back"} href={siteUrl("#writing")}>{"← Back to Writing"}</a>
    </article>
  </section>
  );
}
