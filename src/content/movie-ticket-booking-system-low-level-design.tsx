import { SiteImage } from "../components/SiteImage";
import { DiagramFallback } from "../components/DiagramFallback";
import { siteUrl } from "../lib/paths";

export function ArticleContent() {
  return (
  <section aria-labelledby={"title-movie-ticket-booking-system-low-level-design"} className={"reading-page"} data-reading={"movie-ticket-booking-system-low-level-design"}>
    <div className={"article-crumb"}>
      <a href={siteUrl("#about")}>{"Home"}</a>
      <span>{"/"}</span>
      <a href={siteUrl("#writing")}>{"Writing"}</a>
      <span>{"/"}</span>
      <span>{"Movie Ticket Booking System - Low Level Design"}</span>
    </div>
    <article className={"reading-content"}>
      <header className={"reading-header"}>
        <div className={"label"}>
          {"System Design"}
        </div>
        <h1 id={"title-movie-ticket-booking-system-low-level-design"}>{"Movie Ticket Booking System - Low Level Design"}</h1>
        <p className={"article-meta"}>{"Radhika "}<span>{"·"}</span>{" Apr 15, 2022"}</p>
      </header>
      <div className={"reading-cover article-cover"}>
        <DiagramFallback className="cover-fallback" kind="queue" />
        <SiteImage alt={""} className={"original-cover"} decoding={"async"} loading={"lazy"} src={"https://cdn.hashnode.com/res/hashnode/image/upload/v1650051186890/XOUJvQ6Xd.png"} />
      </div>
      <nav aria-label={"In this article"} className={"article-toc"}>
        <strong>{"In this article"}</strong>
        <ul>
          <li><a href={"#movie-ticket-booking-system-low-level-design--requirements"}>{"Requirements"}</a></li>
          <li><a href={"#movie-ticket-booking-system-low-level-design--classes-in-our-system"}>{"Classes in our system"}</a></li>
          <li><a href={"#movie-ticket-booking-system-low-level-design--database"}>{"Database"}</a></li>
          <li><a href={"#movie-ticket-booking-system-low-level-design--use-cases"}>{"Use Cases"}</a></li>
          <li><a href={"#movie-ticket-booking-system-low-level-design--handling-the-case-when-multiple-users-try-to-book-the-same-seats-at-the-same-time"}>{"Handling the case when multiple users try to book the same seats at the same time"}</a></li>
        </ul>
      </nav>
      <div className={"article-body"}>
        <p>{"An online movie ticket booking system like BookMyShow lets you search movies and book tickets on the go. It also allows you to choose your set of preferred seats. Lets see how this system is designed."}</p>
        <h2 id={"movie-ticket-booking-system-low-level-design--requirements"}>{"Requirements"}</h2>
        <h3 id={"movie-ticket-booking-system-low-level-design--functional-requirements"}>{"Functional Requirements"}</h3>
        <ol>
          <li>{"It shall list the cities where cinemas are located."}</li>
          <li>{"It shall have the list of cinemas where movies are currently being played in a city."}</li>
          <li>{"The system shall have all the shows of a movie. A movie might have multiple shows at a cinema."}</li>
          <li>{"Users shall be able to search movies by their title, genre, language and cinema across a city."}</li>
          <li>{"After a movie is selected by a user, he shall get a list of running shows."}</li>
          <li>{"Users shall be able to select a show at a particular cinema and book tickets (multiple)."}</li>
          <li>{"The users shall get the seating arrangement and should be able to book seats (out of the available ones) of their preference."}</li>
          <li>{"System should send notifications when a ticket is booked ( with seat numbers, show timings, hall details etc.) or cancelled via email or text."}</li>
          <li>{"Users shall be able to pay with credit card, debit card, or UPI to book tickets."}</li>
          <li>{"Users shall be able to add coupon before making payment."}</li>
        </ol>
        <h3 id={"movie-ticket-booking-system-low-level-design--non-functional-requirements"}>{"Non Functional Requirements"}</h3>
        <ol>
          <li>{"System should be able to handle concurrent requests such as when two users try to book same set of seats at the same time."}</li>
          <li>{"As we will be handling financial transactions, so the database should be ACID compliant."}</li>
        </ol>
        <h2 id={"movie-ticket-booking-system-low-level-design--classes-in-our-system"}>{"Classes in our system"}</h2>
        <p>{"Now, lets design the classes for our system and how they will interact with each other."}</p>
        <p>{"These will be the main actors of our system :"}</p>
        <ol>
          <li><strong>{"Admin"}</strong>{" : Admin will be able to add/remove movies and their shows. Also admin can block accounts in case of any suspicious activity."}</li>
          <li><strong>{"User"}</strong>{" : User shall be able to search movies and shows and book tickets."}</li>
          <li><strong>{"Guest"}</strong>{" : Guests will be able to search movies but will have to create an account to book tickets."}</li>
          <li><strong>{"System"}</strong>{" : System will have the details of all the movies and shows. Will be responsible for sending notifications regarding booking or cancellation."}</li>
          <li><strong>{"Front Desk Officer"}</strong>{" : Will take care of booking or cancelling tickets."}</li>
        </ol>
        <p>{"The other main classes for our system would be :"}</p>
        <ul>
          <li><strong>{"Cinema"}</strong>{" : The main part of organization where movies will be played. It will be having attributes like name, location, halls etc."}</li>
          <li><strong>{"Cinema Hall"}</strong>{" : Each cinema will be having multiple cinema halls."}</li>
          <li><strong>{"Movie Show"}</strong>{" : Each cinema hall might be running multiple shows a day for different movies. It will have attributes like movie details, cinema hall, start time and end time etc."}</li>
          <li><strong>{"Movie"}</strong>{" : Its the main entity of our system. It will have attributes like name, genre, release date, ratings, reviews, comments etc."}</li>
          <li><strong>{"Cinema Hall Seat"}</strong>{" : Each cinema hall will have many seats and seats can be of different types like Gold, Silver, Regular etc."}</li>
          <li><strong>{"Show Seat"}</strong>{" : Since each cinema hall can have multiple shows we will have this class which will store if seat is booked or not."}</li>
          <li><strong>{"Booking"}</strong>{" : A booking can be made by a user and a user can book multiple seats. It will have attributes like movie, show, show seats, payment details etc."}</li>
          <li><strong>{"Payment"}</strong>{" : This class will have attributes for payment related info."}</li>
          <li><strong>{"Notification"}</strong>{" : This is to send out notifications to users."}</li>
        </ul>
        <figure className={"article-figure"}>
          <a className={"figure-image-link"} href={"https://cdn.hashnode.com/res/hashnode/image/upload/v1650091471054/yDoJ7nw8O.jpg"} rel={"noopener"} target={"_blank"}><SiteImage alt={"Movie ticket booking system class diagram"} decoding={"async"} loading={"lazy"} src={"https://cdn.hashnode.com/res/hashnode/image/upload/v1650091471054/yDoJ7nw8O.jpg"} fallback="figure" /></a>
          <figcaption>{"Movie ticket booking system class diagram "}<a href={"https://cdn.hashnode.com/res/hashnode/image/upload/v1650091471054/yDoJ7nw8O.jpg"} rel={"noopener"} target={"_blank"}>{"Open original image ↗"}</a></figcaption>
          <p className={"figure-fallback"}>{"The original image could not be loaded. Use the link above to view it."}</p>
        </figure>
        <h2 id={"movie-ticket-booking-system-low-level-design--database"}>{"Database"}</h2>
        <p>{"We primarily have two types of data here :"}</p>
        <ol>
          <li>{"Structured Relational Data :"}<br />{"\nThe data relating to the bookings, payments and seats must be ACID compliant and will be stored in relational database such as SQL."}</li>
          <li>{"Unstructured Data :"}<br />{"\nThe data related to movie's comments, reviews, ratings, description etc. can be stored in non-relational database such as MongoDB."}</li>
        </ol>
        <h2 id={"movie-ticket-booking-system-low-level-design--use-cases"}>{"Use Cases"}</h2>
        <h3 id={"movie-ticket-booking-system-low-level-design--make-a-booking"}>{"Make a Booking"}</h3>
        <ul>
          <li>{"A user/guest or front desk officer enters the search criteria to like name, genre, city, language etc to search the movie."}</li>
          <li>{"The system will perform the search and returns the results."}</li>
          <li>{"If no results are returned, user can refine their search criteria."}</li>
          <li>{"The user will select the movie and show and would be prompted to create an account if its a guest user. Once the account is created for guest user, he can book seats."}</li>
          <li>{"Next the user would be redirected to the seat booking page"}</li>
          <li>{"User selects the seats and goes to the payment page."}</li>
          <li>{"Once payment is done the booking is confirmed and user would be notified with the details."}</li>
        </ul>
        <h3 id={"movie-ticket-booking-system-low-level-design--cancel-a-booking"}>{"Cancel a Booking"}</h3>
        <ul>
          <li>{"To cancel a booking user will enter the booking number or can select the one from active bookings."}</li>
          <li>{"System will validate if the booking was made by the same customer and is still active."}</li>
          <li>{"If the validation is successful, system will cancel the booking and update the available seats for the show."}</li>
          <li>{"System will issue the refund as per the policies and notify the user."}</li>
        </ul>
        <h2 id={"movie-ticket-booking-system-low-level-design--handling-the-case-when-multiple-users-try-to-book-the-same-seats-at-the-same-time"}>{"Handling the case when multiple users try to book the same seats at the same time"}</h2>
        <p>{"There might be a case that two or more users try to book same seats at the same time. We will have to handle concurrency to make our system reliable and to avoid ending up booking same seats for two users."}</p>
        <p>{"There can be multiple ways to solve the concurrency problem here:"}</p>
        <h3 id={"movie-ticket-booking-system-low-level-design--db-locking"}>{"DB Locking"}</h3>
        <p>{"Once a user starts booking a seat we can book that seat temporarily for that user for a fixed interval of time, say 5 or 10 mins. To maintain this we can have columns like start time and end time against each show seat. As soon as a user starts booking we can update the start time as current time and end time as current time + 10 mins.\nIn addition to these, we can maintain a flag "}<code>{"isReserved"}</code>{" (which stores if a seat is booked) and user Id. And to fetch the details of available seats for any further users we can update the query to fetch the fetch the seats where end time is greater than current time and seat is not reserved.\nOnce a booking is completed we can update the isReserved flag to true."}</p>
        <h3 id={"movie-ticket-booking-system-low-level-design--transaction-isolation-levels"}>{"Transaction Isolation Levels"}</h3>
        <p>{"We can use transaction isolation levels in our DB. We can set the transaction isolation level as Serializable which is the highest isolation level and locks the rows before we update them."}</p>
        <h3 id={"movie-ticket-booking-system-low-level-design--thread-synchronization"}>{"Thread Synchronization"}</h3>
        <p>{"In case we have a single instance running i.e. one JVM we can consider the booking function to be the critical section. This will allow only one thread to access the critical section at a time."}</p>
        <h3 id={"movie-ticket-booking-system-low-level-design--synchronization-in-distributed-cache"}>{"Synchronization in distributed cache"}</h3>
        <p>{"If we have a distributed system, the approach of declaring a critical section would not work as a synchronization block can provide access to shared resource on a single JVM and not across multiple JVMs. To handle this scenario in a distributed system we can use distributed cache like Redis or HazelCast that can read and update the value in one atomic operation."}</p>
        <p>{"These are some of the ways we can handle concurrency in our system. For more details you can refer "}<a href={"https://codeminion.hashnode.dev/how-does-bookmyshow-handle-concurrent-bookings"}>{"How does BookMyShow handle concurrent bookings"}</a>{"."}</p>
        <p>{"Thanks for your time. I hope this article helped in providing an insight of how a movie booking system is designed. Feel free to comment and follow for more such articles."}</p>
      </div>
      <div className={"article-original"}>
        {"Also available on "}
        <a href={"https://radhikanarang.hashnode.dev/movie-ticket-booking-system-low-level-design"} rel={"noopener"} target={"_blank"}>{"Hashnode ↗"}</a>
      </div>
      <a className={"article-back"} href={siteUrl("#writing")}>{"← Back to Writing"}</a>
    </article>
  </section>
  );
}
