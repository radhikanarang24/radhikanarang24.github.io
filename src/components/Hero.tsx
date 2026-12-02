

export function Hero() {
  return (
  <div className={"about-landing"}>
    <div className={"hero"}>
      <div>
        <h1 className={"intro"}>{"I build software"}<br />{"that scales."}</h1>
        <p>{"I'm a software engineer with 8+ years of experience building software products, distributed systems and large-scale platforms."}</p>
        <p>{"My experience spans system design, API development, event-driven systems, product development, performance optimization and production reliability. I enjoy taking complex problems from design to implementation, working across teams and mentoring fellow engineers."}</p>
        <p>{"I'm also exploring how AI can make engineering workflows more effective."}</p>
        <div className={"intro-links"}>
          <a href={"#writing"}><svg aria-hidden={"true"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.7"} viewBox={"0 0 24 24"}><path d={"M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0 0 4h13"}></path><path d={"M8 7h7m-7 4h5"}></path></svg>{"Read my writing "}<span aria-hidden={"true"}>{"→"}</span></a>
          <a href={"#contact"}>{"Get in touch "}<span aria-hidden={"true"}>{"↗"}</span></a>
        </div>
      </div>
    </div>
    <div className={"stats"}>
      <div>
        <svg aria-hidden={"true"} strokeLinecap={"round"} strokeLinejoin={"round"} viewBox={"0 0 24 24"}><path d={"M2 10l10-5 10 5-10 5-10-5Z"}></path><path d={"M6 12v5c3 3 9 3 12 0v-5M22 10v6"}></path></svg>
        <div className={"stat-copy"}>
          <strong>{"B.E. in Information Technology"}</strong>
          <small>{"Panjab University"}</small>
        </div>
      </div>
      <div>
        <svg aria-hidden={"true"} strokeLinecap={"round"} strokeLinejoin={"round"} viewBox={"0 0 24 24"}><rect height={"14"} rx={"2"} width={"18"} x={"3"} y={"7"}></rect><path d={"M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18M10 13v2h4v-2"}></path></svg>
        <div className={"stat-copy"}>
          <strong>{"8+ years of experience"}</strong>
          <small>{"Product & platform engineering"}</small>
        </div>
      </div>
      <div>
        <svg aria-hidden={"true"} strokeLinecap={"round"} strokeLinejoin={"round"} viewBox={"0 0 24 24"}><path d={"M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M22 21v-2a4 4 0 0 0-3-3.9M16 3.2a4 4 0 0 1 0 7.6"}></path><circle cx={"10"} cy={"7"} r={"4"}></circle></svg>
        <div className={"stat-copy"}>
          <strong>{"Technical ownership & mentoring"}</strong>
          <small>{"Leading a team of engineers"}</small>
        </div>
      </div>
    </div>
  </div>
  );
}
