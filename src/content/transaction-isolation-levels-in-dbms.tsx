import { SiteImage } from "../components/SiteImage";
import { DiagramFallback } from "../components/DiagramFallback";
import { siteUrl } from "../lib/paths";

export function ArticleContent() {
  return (
  <section aria-labelledby={"title-transaction-isolation-levels-in-dbms"} className={"reading-page"} data-reading={"transaction-isolation-levels-in-dbms"}>
    <div className={"article-crumb"}>
      <a href={siteUrl("#about")}>{"Home"}</a>
      <span>{"/"}</span>
      <a href={siteUrl("#writing")}>{"Writing"}</a>
      <span>{"/"}</span>
      <span>{"Transaction Isolation Levels in DBMS"}</span>
    </div>
    <article className={"reading-content"}>
      <header className={"reading-header"}>
        <div className={"label"}>
          {"Databases"}
        </div>
        <h1 id={"title-transaction-isolation-levels-in-dbms"}>{"Transaction Isolation Levels in DBMS"}</h1>
        <p className={"article-meta"}>{"Radhika "}<span>{"·"}</span>{" Apr 10, 2022"}</p>
      </header>
      <div className={"reading-cover article-cover"}>
        <DiagramFallback className="cover-fallback" kind="graph" />
        <SiteImage alt={""} className={"original-cover"} decoding={"async"} loading={"lazy"} src={"https://cdn.hashnode.com/res/hashnode/image/upload/v1649599565299/mFii82hVh.jpeg"} />
      </div>
      <nav aria-label={"In this article"} className={"article-toc"}>
        <strong>{"In this article"}</strong>
        <ul>
          <li><a href={"#transaction-isolation-levels-in-dbms--isolation-levels"}>{"Isolation Levels"}</a></li>
          <li><a href={"#transaction-isolation-levels-in-dbms--syntax-for-set-transaction-isolation-level"}>{"Syntax for Set Transaction Isolation Level"}</a></li>
          <li><a href={"#transaction-isolation-levels-in-dbms--choosing-an-isolation-level"}>{"Choosing an Isolation Level"}</a></li>
        </ul>
      </nav>
      <div className={"article-body"}>
        <p>{"This article mainly covers the concurrency effects and transaction isolation levels we can choose to avoid these effects in our system."}</p>
        <p>{"As we know in order to maintain consistency in a database, it follows ACID properties. And out of the four properties( Atomicity, Consistency, Isolation and Durability), "}<strong>{"Isolation"}</strong>{" determines how transaction integrity is visible to other users and systems. It means that a transaction should take place in a system in such a way that its the only transaction accessing the resources in a database system."}</p>
        <p>{"Isolation levels define the degree to which a transaction must be isolated from the data modifications made by any other transactions. A transaction isolation level is defined by the following phenomena:"}</p>
        <p><strong>{"Dirty Read"}</strong></p>
        <p>{"A dirty read is a situation when a transaction reads the rows or data that is not yet committed.\nFor example,"}</p>
        <ul>
          <li>{"Transaction 1 ( T1) modifies a row and leaves the data uncommitted."}</li>
          <li>{"Meanwhile, transaction 2 (T2) reads some data including the row modified by T1."}</li>
          <li>{"If T1 now rolls back the update, then T2 would have read data that is considered to have not existed."}</li>
        </ul>
        <figure className={"article-figure"}>
          <a className={"figure-image-link"} href={"https://cdn.hashnode.com/res/hashnode/image/upload/v1649603165428/NCFxPu1jG.jpg"} rel={"noopener"} target={"_blank"}><SiteImage alt={"Dirty read illustration"} decoding={"async"} loading={"lazy"} src={"https://cdn.hashnode.com/res/hashnode/image/upload/v1649603165428/NCFxPu1jG.jpg"} fallback="figure" /></a>
          <figcaption>{"Dirty read illustration "}<a href={"https://cdn.hashnode.com/res/hashnode/image/upload/v1649603165428/NCFxPu1jG.jpg"} rel={"noopener"} target={"_blank"}>{"Open original image ↗"}</a></figcaption>
          <p className={"figure-fallback"}>{"The original image could not be loaded. Use the link above to view it."}</p>
        </figure>
        <p><strong>{"Non Repeatable Read"}</strong></p>
        <p>{"It occurs when a transaction reads the same row twice and gets different data each time.\nFor example,"}</p>
        <ul>
          <li>{"If a transaction 1 (T1) reads some data."}</li>
          <li>{"Now transaction 2 (T2) modifies the same data and commits."}</li>
          <li>{"If T1 reads the same data again, now it will get different value."}</li>
        </ul>
        <figure className={"article-figure"}>
          <a className={"figure-image-link"} href={"https://cdn.hashnode.com/res/hashnode/image/upload/v1649603387616/aBj0AHwoT.jpg"} rel={"noopener"} target={"_blank"}><SiteImage alt={"Non-repeatable read illustration"} decoding={"async"} loading={"lazy"} src={"https://cdn.hashnode.com/res/hashnode/image/upload/v1649603387616/aBj0AHwoT.jpg"} fallback="figure" /></a>
          <figcaption>{"Non-repeatable read illustration "}<a href={"https://cdn.hashnode.com/res/hashnode/image/upload/v1649603387616/aBj0AHwoT.jpg"} rel={"noopener"} target={"_blank"}>{"Open original image ↗"}</a></figcaption>
          <p className={"figure-fallback"}>{"The original image could not be loaded. Use the link above to view it."}</p>
        </figure>
        <p><strong>{"Phantom Read"}</strong></p>
        <p>{"A Phantom read occurs when two same queries are executed but the rows retrieved by two are different.\nFor example,"}</p>
        <ul>
          <li>{"If transaction 1 (T1) reads a set of rows through search criteria."}</li>
          <li>{"And transaction 2 (T2) now adds a new row that matches the search criteria for T1."}</li>
          <li>{"If T1 re-executes now then it gets different rows."}</li>
        </ul>
        <figure className={"article-figure"}>
          <a className={"figure-image-link"} href={"https://cdn.hashnode.com/res/hashnode/image/upload/v1649617418889/ztGPfvGeF.jpg"} rel={"noopener"} target={"_blank"}><SiteImage alt={"Phantom read illustration"} decoding={"async"} loading={"lazy"} src={"https://cdn.hashnode.com/res/hashnode/image/upload/v1649617418889/ztGPfvGeF.jpg"} fallback="figure" /></a>
          <figcaption>{"Phantom read illustration "}<a href={"https://cdn.hashnode.com/res/hashnode/image/upload/v1649617418889/ztGPfvGeF.jpg"} rel={"noopener"} target={"_blank"}>{"Open original image ↗"}</a></figcaption>
          <p className={"figure-fallback"}>{"The original image could not be loaded. Use the link above to view it."}</p>
        </figure>
        <h2 id={"transaction-isolation-levels-in-dbms--isolation-levels"}>{"Isolation Levels"}</h2>
        <h3 id={"transaction-isolation-levels-in-dbms--read-uncommitted"}>{"READ UNCOMMITTED"}</h3>
        <ul>
          <li>{"In this level, dirty reads are allowed as the statements can read rows that have been modified by other transactions but not yet committed."}</li>
          <li>{"Transactions with READ UNCOMMITTED level "}<strong>{"do not have shared locks"}</strong>{" to prevent other transactions from modifying data read by the current transaction."}</li>
        </ul>
        <blockquote>{"\n"}<p>{"Shared lock is also called read lock, used for reading data items only. They ensure that a record is not in process of being updated during a read-only request."}</p>{"\n"}</blockquote>
        <ul>
          <li>{"Also, the transactions are "}<strong>{"not blocked by exclusive locks"}</strong>{" ( that would prevent the current transaction from reading rows that have been modified but not yet committed by other transactions)."}</li>
        </ul>
        <blockquote>{"\n"}<p>{"With the Exclusive Lock, a data item can be read as well as written. Also called write lock.\nAn exclusive lock prevents any other locker from obtaining any sort of a lock on the object.\nThey can be owned by only one transaction at a time."}</p>{"\n"}</blockquote>
        <ul>
          <li>{"This is the "}<strong>{"lowest"}</strong>{" isolation level. This option has the same effect as setting NOLOCK on all tables in all SELECT statements in a transaction."}</li>
        </ul>
        <h3 id={"transaction-isolation-levels-in-dbms--read-committed"}>{"READ COMMITTED"}</h3>
        <ul>
          <li>{"In this level, statements cannot read data that has been modified but not committed by other transactions. This prevents dirty reads."}</li>
          <li>{"Data can be changed by other transactions between individual statements within the current transaction, resulting in nonrepeatable reads or phantom data. This option is the SQL Server default."}</li>
          <li>{"In this isolation level, the behavior depends on the setting of the READ_COMMITTED_SNAPSHOT database option:\n"}<ul>{"\n"}<li>{"If READ_COMMITTED_SNAPSHOT is set to OFF (the default on SQL Server), the Database Engine "}<strong>{"uses shared locks"}</strong>{" to prevent other transactions from modifying rows while the current transaction is running a read operation."}</li>{"\n"}<li>{"If READ_COMMITTED_SNAPSHOT is set to ON (the default on Azure SQL Database), the Database Engine "}<strong>{"uses row versioning"}</strong>{" to present each statement with a transactionally consistent snapshot of the data as it existed at the start of the statement."}</li>{"\n"}</ul>{"\n"}</li>
        </ul>
        <h3 id={"transaction-isolation-levels-in-dbms--repeatable-read"}>{"REPEATABLE READ"}</h3>
        <ul>
          <li>{"In this isolation level, statements cannot read data that has been modified but not yet committed by other transactions and no other transactions can modify data that has been read by the current transaction until the current transaction completes."}</li>
          <li><strong>{"Shared locks are placed on all data read"}</strong>{" by each statement in the transaction and are held until the transaction completes. As the shared locks are held until the transaction completes, concurrency is lower than the default READ COMMITTED isolation level. Hence, this level should be used when necessary."}</li>
          <li>{"However, if a query with the same search criteria (the same WHERE clause) is executed more than once, each execution may return different set of rows. This may happen because other transactions are allowed to insert new rows that satisfy the search criteria or update some rows in such way that they now satisfy the search criteria "}<strong>{"leading to phantom reads"}</strong>{"."}</li>
        </ul>
        <h3 id={"transaction-isolation-levels-in-dbms--snapshot"}>{"SNAPSHOT"}</h3>
        <ul>
          <li>{"Here, the effect is as if the statements in a transaction gets a snapshot of the committed data as it existed at the start of the transaction."}</li>
          <li>{"It specifies that data read by any statement in a transaction will be the transactionally consistent version of the data that existed at the start of the transaction."}</li>
        </ul>
        <h3 id={"transaction-isolation-levels-in-dbms--serializable"}>{"SERIALIZABLE"}</h3>
        <ul>
          <li>{"This isolation level guarantees that statements cannot read data that has been modified but not yet committed by other transactions. Also, no other transactions can modify data that has been read by the current transaction until the current transaction completes."}</li>
          <li>{"Other transactions cannot insert new rows with key values that would fall in the range of keys read by any statements in the current transaction until the current transaction completes (unlike repeatable read isolation level)."}</li>
          <li>{"This is the "}<strong>{"highest"}</strong>{" isolation levels as it locks the entire ranges of keys and holds the locks until the transaction completes."}</li>
          <li>{"Since the concurrency is lower, it is recommended to use this option only when necessary. This option has the same effect as setting HOLDLOCK on all tables in all SELECT statements in a transaction."}</li>
        </ul>
        <figure className={"article-figure"}>
          <a className={"figure-image-link"} href={"https://cdn.hashnode.com/res/hashnode/image/upload/v1649614341127/ZHOtlIyPe.jpg"} rel={"noopener"} target={"_blank"}><SiteImage alt={"Transaction isolation levels diagram"} decoding={"async"} loading={"lazy"} src={"https://cdn.hashnode.com/res/hashnode/image/upload/v1649614341127/ZHOtlIyPe.jpg"} fallback="figure" /></a>
          <figcaption>{"Transaction isolation levels diagram "}<a href={"https://cdn.hashnode.com/res/hashnode/image/upload/v1649614341127/ZHOtlIyPe.jpg"} rel={"noopener"} target={"_blank"}>{"Open original image ↗"}</a></figcaption>
          <p className={"figure-fallback"}>{"The original image could not be loaded. Use the link above to view it."}</p>
        </figure>
        <h2 id={"transaction-isolation-levels-in-dbms--syntax-for-set-transaction-isolation-level"}>{"Syntax for Set Transaction Isolation Level"}</h2>
        <pre><code className={"language-sql"}>{"--SYNTAX FOR SQL SERVER AND AZURE SQL DATABASE\n\nSET TRANSACTION ISOLATION LEVEL {\n      READ UNCOMMITTED |\n      READ COMMITTED |\n      REPEATABLE READ |\n      SNAPSHOT |\n      SERIALIZABLE\n}\n"}</code></pre>
        <h2 id={"transaction-isolation-levels-in-dbms--choosing-an-isolation-level"}>{"Choosing an Isolation Level"}</h2>
        <p>{"Choosing a transaction isolation level doesn't affect the locks that are acquired to protect data modifications. A transaction always gets an exclusive lock on any data it modifies. It holds that lock until the transaction completes, whatever the isolation level set for that transaction.\nFor read operations, transaction isolation levels mainly define how the operation is protected from the effects of other transactions."}</p>
        <p>{"A lower isolation level increases the ability of many users to access data at the same time, but it increases the number of concurrency effects ( such as dirty reads or phantom reads), that users might see."}</p>
        <p>{"A higher isolation level reduces the types of concurrency effects that users might see. But it requires more system resources and increases the chances that one transaction will block another. Choosing the appropriate isolation level depends on balancing the data integrity requirements of the application against the overhead of each isolation level."}</p>
        <figure className={"article-figure"}>
          <a className={"figure-image-link"} href={"https://cdn.hashnode.com/res/hashnode/image/upload/v1649599016224/M5EgevHUx.PNG"} rel={"noopener"} target={"_blank"}><SiteImage alt={"Isolation levels and concurrency effects"} decoding={"async"} loading={"lazy"} src={"https://cdn.hashnode.com/res/hashnode/image/upload/v1649599016224/M5EgevHUx.PNG"} fallback="figure" /></a>
          <figcaption>{"Isolation levels and concurrency effects "}<a href={"https://cdn.hashnode.com/res/hashnode/image/upload/v1649599016224/M5EgevHUx.PNG"} rel={"noopener"} target={"_blank"}>{"Open original image ↗"}</a></figcaption>
          <p className={"figure-fallback"}>{"The original image could not be loaded. Use the link above to view it."}</p>
        </figure>
        <p>{"Transactions must be run at an isolation level of at least repeatable read to prevent lost updates that can occur when two transactions each retrieve the same row."}</p>
        <p>{"Thank you for making it to the end. Feel free to comment and follow for updates!"}</p>
      </div>
      <div className={"article-original"}>
        {"Also available on "}
        <a href={"https://radhikanarang.hashnode.dev/transaction-isolation-levels-in-dbms"} rel={"noopener"} target={"_blank"}>{"Hashnode ↗"}</a>
      </div>
      <a className={"article-back"} href={siteUrl("#writing")}>{"← Back to Writing"}</a>
    </article>
  </section>
  );
}
