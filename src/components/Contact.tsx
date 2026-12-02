import { profile, emailComposeUrl } from "../data/profile";


export function Contact() {
  return (
  <section className={"section"} id={"contact"}>
    <div className={"sectionhead"}>
      <h2>{"Get in touch"}</h2>
    </div>
    <div className={"contact"}>
      <div>
        <h3>{"Let's "}<span>{"connect."}</span></h3>
        <p>{"Always happy to exchange ideas about software engineering, technology and interesting problems."}</p>
        <div className={"contact-links"}>
          <a className={"contact-button contact-linkedin"} href={profile.linkedin} rel={"noopener noreferrer"} target={"_blank"}><svg aria-hidden={"true"} viewBox={"0 0 24 24"}><path d={"M4 9h4v11H4zM6 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM12 9h4v2c1-3 6-3 6 2v7h-4v-6c0-2-2-2-2 0v6h-4z"}></path></svg>{" LinkedIn "}<span aria-hidden={"true"}>{"↗"}</span></a>
          <a className={"contact-button contact-github"} href={profile.github} rel={"noopener noreferrer"} target={"_blank"}><svg aria-hidden={"true"} viewBox={"0 0 24 24"}><path d={"M9 19c-4 1-4-2-6-2m12 5v-4c0-1-.3-2-1-2 3-.3 6-1 6-6a5 5 0 0 0-1-3c0-1 0-2-.4-3-1 0-2 .5-3 1a12 12 0 0 0-7 0c-1-.5-2-1-3-1C5 5 5 6 5 7a5 5 0 0 0-1 3c0 5 3 5.7 6 6-.7.5-1 1-1 2v4"}></path></svg>{" GitHub "}<span aria-hidden={"true"}>{"↗"}</span></a>
          <a aria-label={"Email me"} className={"contact-button contact-email"} href={emailComposeUrl} rel={"noopener noreferrer"} target={"_blank"} title={"Open Gmail compose in a new tab"}><svg aria-hidden={"true"} viewBox={"0 0 24 24"}><rect height={"14"} rx={"2"} width={"18"} x={"3"} y={"5"}></rect><path d={"m3 7 9 6 9-6"}></path></svg>{" Email me "}<span aria-hidden={"true"}>{"↗"}</span></a>
        </div>
      </div>
    </div>
  </section>
  );
}
