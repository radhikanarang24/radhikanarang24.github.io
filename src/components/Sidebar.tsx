import { profile, emailComposeUrl } from "../data/profile";


export function Sidebar() {
  return (
  <aside className={"side"}>
    <div className={"profile"}>
      <h2 className={"profile-name"}>{"Radhika"}</h2>
      <div className={"role"}>
        {"Software Engineer"}
        <span className={"current-company"}><span aria-hidden={"true"} className={"ms mini-ms"}><i style={{"background": "#f25022"}}></i><i style={{"background": "#7fba00"}}></i><i style={{"background": "#00a4ef"}}></i><i style={{"background": "#ffb900"}}></i></span>{"Microsoft"}</span>
      </div>
      <p className={"side-intro"}>{"I enjoy solving complex engineering problems and building reliable software that continues to scale, evolve and create meaningful impact."}</p>
      <p>{"Previously at Arcesium and UnitedHealth Group (Optum)."}</p>
      <div className={"profile-rule"} />
      <div className={"label interest-label"}>
        {"Core technologies"}
      </div>
      <div className={"sidebar-stack"} aria-label={"Core technologies"}>
        <span>{"Java"}</span>
        <span>{"C#"}</span>
        <span>{"Kafka"}</span>
        <span>{"Elasticsearch"}</span>
        <span>{"TypeScript"}</span>
        <span>{"Azure"}</span>
      </div>
      <div className={"profile-rule"} />
      <div className={"label interest-label"}>
        {"Interests"}
      </div>
      <div className={"sidebar-topics"} aria-label={"Interests"}>
        <span>{"System architecture"}</span>
        <span>{"Distributed systems"}</span>
        <span>{"AI & emerging technologies"}</span>
      </div>
      <div className={"profile-rule"} />
      <div className={"socials"}>
        <a aria-label={"LinkedIn"} href={profile.linkedin} rel={"noopener noreferrer"} target={"_blank"}><svg aria-hidden={"true"} viewBox={"0 0 24 24"}><path d={"M4 9h4v11H4zM6 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM12 9h4v2c1-3 6-3 6 2v7h-4v-6c0-2-2-2-2 0v6h-4z"}></path></svg>{" LinkedIn ↗"}</a>
        <a aria-label={"GitHub"} href={profile.github} rel={"noopener noreferrer"} target={"_blank"}><svg aria-hidden={"true"} viewBox={"0 0 24 24"}><path d={"M9 19c-4 1-4-2-6-2m12 5v-4c0-1-.3-2-1-2 3-.3 6-1 6-6a5 5 0 0 0-1-3c0-1 0-2-.4-3-1 0-2 .5-3 1a12 12 0 0 0-7 0c-1-.5-2-1-3-1C5 5 5 6 5 7a5 5 0 0 0-1 3c0 5 3 5.7 6 6-.7.5-1 1-1 2v4"}></path></svg>{" GitHub ↗"}</a>
        <a aria-label={"Email me"} href={emailComposeUrl} rel={"noopener noreferrer"} target={"_blank"} title={"Open Gmail compose in a new tab"}><svg aria-hidden={"true"} viewBox={"0 0 24 24"}><rect height={"14"} rx={"2"} width={"18"} x={"3"} y={"5"}></rect><path d={"m3 7 9 6 9-6"}></path></svg>{" Email ↗"}</a>
      </div>
    </div>
  </aside>
  );
}
