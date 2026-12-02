import { SiteImage } from "../components/SiteImage";

export function Career() {
  return (
  <section className={"section"} id={"career"}>
    <div className={"sectionhead"}>
      <h2>{"Career journey"}</h2>
    </div>
    <div className={"career"}>
      <div className={"job"}>
        <div className={"logo"}>
          <div className={"ms"}>
            <i style={{"background": "#f25022"}}></i>
            <i style={{"background": "#7fba00"}}></i>
            <i style={{"background": "#00a4ef"}}></i>
            <i style={{"background": "#ffb900"}}></i>
          </div>
        </div>
        <div>
          <h4>{"Microsoft"}</h4>
          <div className={"position"}>
            {"Software Engineer II"}
          </div>
          <p>{"Designing and developing scalable content management and delivery platforms, with a focus on event-driven ingestion, API development and service reliability. Previously contributed to PowerPoint Web experiences and performance improvements."}</p>
          <div className={"highlights"}>
            <span>{"Distributed content platforms"}</span>
            <span>{"Performance & reliability"}</span>
            <span>{"Cross-team delivery"}</span>
          </div>
        </div>
        <div className={"date"}>
          {"Aug 2022 — Present"}
        </div>
      </div>
      <div className={"job"}>
        <div aria-label={"Arcesium logo"} className={"logo company-image"} style={{"color": "#77a9d8"}}>
          <span className={"company-fallback"}>{"A"}</span>
          <SiteImage alt={"Arcesium logo"} src={"https://miro.medium.com/v2/resize%3Afit%3A1000/1%2Anr-NzErJRDg-ks_iDhyRhw.png"} hideDiagramOnLoad />
        </div>
        <div>
          <h4>{"Arcesium"}</h4>
          <div className={"position"}>
            {"Senior Software Engineer"}
          </div>
          <p>{"Built enterprise compliance applications, including consultation workflows, asynchronous event processing and advanced search. Contributed across design, backend development and feature delivery."}</p>
          <div className={"highlights"}>
            <span>{"Compliance platforms"}</span>
            <span>{"Kafka workflows"}</span>
            <span>{"Search & APIs"}</span>
          </div>
        </div>
        <div className={"date"}>
          {"May 2020 — Aug 2022"}
        </div>
      </div>
      <div className={"job"}>
        <div aria-label={"UnitedHealth Group (Optum) logo"} className={"logo company-image"} style={{"color": "#f3a05f"}}>
          <span className={"company-fallback"}>{"Optum"}</span>
          <SiteImage alt={"UnitedHealth Group (Optum) logo"} src={"https://upload.wikimedia.org/wikipedia/commons/6/6a/Optum_logo_2021.svg"} hideDiagramOnLoad />
        </div>
        <div>
          <h4>{"UnitedHealth Group (Optum)"}</h4>
          <div className={"position"}>
            {"Software Engineer"}
          </div>
          <p>{"Developed backend modules for healthcare claims processing, focusing on performance, reliability and maintainability."}</p>
          <div className={"highlights"}>
            <span>{"Claims processing"}</span>
            <span>{"Enterprise backend"}</span>
          </div>
        </div>
        <div className={"date"}>
          {"Jul 2018 — May 2020"}
        </div>
      </div>
    </div>
  </section>
  );
}
