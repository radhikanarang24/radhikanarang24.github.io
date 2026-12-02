import { SiteImage } from "../components/SiteImage";
import { siteUrl } from "../lib/paths";

export function Technologies() {
  return (
  <div className={"home-stack"}>
    <h3 className={"stack-title"}>{"Technologies I work with"}</h3>
    <div className={"techgrid"} id={"tech"}>
      <div className={"tech"}>
        <h4>{"Languages"}</h4>
        <div className={"techitems"}>
          <div className={"techitem"}>
            <div className={"brand-icon"}>
              <SiteImage alt={""} className={"embedded-logo"} src={siteUrl("assets/images/technologies/java.png")} />
            </div>
            <span>{"Java"}</span>
          </div>
          <div className={"techitem"}>
            <div className={"brand-icon"}>
              <div className={"fallback-art"}>
                <svg aria-hidden={"true"} fill={"none"} stroke={"#b9a2ff"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2.4"} viewBox={"0 0 48 48"}><rect fill={"#8b54b8"} height={"38"} rx={"8"} stroke={"none"} width={"38"} x={"5"} y={"5"}></rect><text fill={"white"} fontFamily={"Arial,sans-serif"} fontSize={"15"} fontWeight={"700"} stroke={"none"} textAnchor={"middle"} x={"24"} y={"29"}>{"C#"}</text></svg>
              </div>
              <SiteImage alt={""} className={"remote-logo"} src={"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg"} fallback="logo" />
            </div>
            <span>{"C#"}</span>
          </div>
          <div className={"techitem"}>
            <div className={"brand-icon"}>
              <div className={"fallback-art"}>
                <svg aria-hidden={"true"} fill={"none"} stroke={"#b9a2ff"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2.4"} viewBox={"0 0 48 48"}><rect fill={"#347bb9"} height={"38"} rx={"8"} stroke={"none"} width={"38"} x={"5"} y={"5"}></rect><text fill={"white"} fontFamily={"Arial,sans-serif"} fontSize={"15"} fontWeight={"700"} stroke={"none"} textAnchor={"middle"} x={"24"} y={"29"}>{"C++"}</text></svg>
              </div>
              <SiteImage alt={""} className={"remote-logo"} src={"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg"} fallback="logo" />
            </div>
            <span>{"C++"}</span>
          </div>
          <div className={"techitem"}>
            <div className={"brand-icon"}>
              <div className={"fallback-art"}>
                <svg aria-hidden={"true"} fill={"none"} stroke={"#b9a2ff"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2.4"} viewBox={"0 0 48 48"}><rect fill={"#3178c6"} height={"38"} rx={"2"} stroke={"none"} width={"38"} x={"5"} y={"5"}></rect><text fill={"white"} fontFamily={"Arial"} fontSize={"20"} fontWeight={"bold"} stroke={"none"} textAnchor={"end"} x={"39"} y={"37"}>{"TS"}</text></svg>
              </div>
              <SiteImage alt={""} className={"remote-logo"} src={"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg"} fallback="logo" />
            </div>
            <span>{"TypeScript"}</span>
          </div>
        </div>
      </div>
      <div className={"tech"}>
        <h4>{"Backend & Distributed Systems"}</h4>
        <div className={"techitems"}>
          <div className={"techitem"}>
            <div className={"brand-icon"}>
              <SiteImage alt={""} className={"embedded-logo"} src={siteUrl("assets/images/technologies/spring-boot.png")} />
            </div>
            <span>{"Spring Boot"}</span>
          </div>
          <div className={"techitem"}>
            <div className={"brand-icon"}>
              <div className={"fallback-art"}>
                <svg aria-hidden={"true"} fill={"none"} stroke={"#b9a2ff"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2.4"} viewBox={"0 0 48 48"}><rect fill={"#6945be"} height={"38"} rx={"8"} stroke={"none"} width={"38"} x={"5"} y={"5"}></rect><text fill={"white"} fontFamily={"Arial,sans-serif"} fontSize={"15"} fontWeight={"700"} stroke={"none"} textAnchor={"middle"} x={"24"} y={"29"}>{".NET"}</text></svg>
              </div>
              <SiteImage alt={""} className={"remote-logo"} src={"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dotnetcore/dotnetcore-original.svg"} fallback="logo" />
            </div>
            <span>{"ASP.NET"}</span>
          </div>
          <div className={"techitem"}>
            <div className={"brand-icon"}>
              <svg aria-hidden={"true"} fill={"none"} stroke={"#72b7f5"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2.4"} viewBox={"0 0 48 48"}><ellipse cx={"24"} cy={"11"} fill={"#234c70"} rx={"16"} ry={"6"}></ellipse><path d={"M8 11v25c0 8 32 8 32 0V11M8 19c0 8 32 8 32 0"}></path><text fill={"#c3e4ff"} fontSize={"11"} fontWeight={"700"} stroke={"none"} textAnchor={"middle"} x={"24"} y={"32"}>{"SQL"}</text></svg>
            </div>
            <span>{"SQL"}</span>
          </div>
          <div className={"techitem"}>
            <div className={"brand-icon"}>
              <SiteImage alt={""} className={"embedded-logo"} src={siteUrl("assets/images/technologies/postgresql.png")} />
            </div>
            <span>{"PostgreSQL"}</span>
          </div>
          <div className={"techitem"}>
            <div className={"brand-icon"}>
              <div className={"fallback-art"}>
                <svg aria-hidden={"true"} fill={"none"} stroke={"#79c5ff"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2.4"} viewBox={"0 0 48 48"}><ellipse cx={"23"} cy={"23"} fill={"#235c8a"} rx={"16"} ry={"13"}></ellipse><ellipse cx={"23"} cy={"23"} rx={"22"} ry={"7"} transform={"rotate(-35 23 23)"}></ellipse><path d={"M15 16l5 3-5 3m17-6-5 3 5 3"}></path></svg>
              </div>
              <SiteImage alt={""} className={"remote-logo"} src={"https://raw.githubusercontent.com/benc-uk/icon-collection/master/azure-icons/Azure-Cosmos-DB.svg"} fallback="logo" />
            </div>
            <span>{"Cosmos DB"}</span>
          </div>
          <div className={"techitem"}>
            <div className={"brand-icon"}>
              <svg aria-hidden={"true"} fill={"none"} stroke={"#79baff"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2.4"} viewBox={"0 0 48 48"}><rect fill={"#233957"} height={"32"} rx={"6"} width={"40"} x={"4"} y={"8"}></rect><path d={"M4 17h40M11 12h1m4 0h1"}></path><path d={"m17 24-6 5 6 5m14-10 6 5-6 5m-5-13-4 16"}></path></svg>
            </div>
            <span>{"REST APIs"}</span>
          </div>
          <div className={"techitem"}>
            <div className={"brand-icon"}>
              <svg aria-hidden={"true"} fill={"none"} stroke={"#b9a2ff"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2.4"} viewBox={"0 0 48 48"}><rect fill={"#393259"} height={"13"} rx={"3"} width={"14"} x={"17"} y={"3"}></rect><rect fill={"#393259"} height={"13"} rx={"3"} width={"15"} x={"3"} y={"31"}></rect><rect fill={"#393259"} height={"13"} rx={"3"} width={"15"} x={"30"} y={"31"}></rect><path d={"M24 16v8H10.5v7M24 24h13.5v7"}></path></svg>
            </div>
            <span>{"Microservices"}</span>
          </div>
        </div>
      </div>
      <div className={"tech"}>
        <h4>{"Cloud & Infrastructure"}</h4>
        <div className={"techitems"}>
          <div className={"techitem"}>
            <div className={"brand-icon"}>
              <SiteImage alt={""} className={"embedded-logo"} src={siteUrl("assets/images/technologies/apache-kafka.png")} />
            </div>
            <span>{"Apache Kafka"}</span>
          </div>
          <div className={"techitem"}>
            <div className={"brand-icon"}>
              <SiteImage alt={""} className={"embedded-logo"} src={siteUrl("assets/images/technologies/elasticsearch.png")} />
            </div>
            <span>{"Elasticsearch"}</span>
          </div>
          <div className={"techitem"}>
            <div className={"brand-icon"}>
              <div className={"fallback-art"}>
                <svg aria-hidden={"true"} fill={"none"} stroke={"#b9a2ff"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2.4"} viewBox={"0 0 48 48"}><path d={"M20 5h12l12 37H16l-6-8h20L20 5Z"} fill={"#1689d8"} stroke={"none"}></path><path d={"M19 5 3 34h15l12-29Z"} fill={"#50b7ed"} stroke={"none"}></path></svg>
              </div>
              <SiteImage alt={""} className={"remote-logo"} src={"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg"} fallback="logo" />
            </div>
            <span>{"Microsoft Azure"}</span>
          </div>
          <div className={"techitem"}>
            <div className={"brand-icon"}>
              <svg aria-hidden={"true"} fill={"none"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2.1"} viewBox={"0 0 48 48"}><rect fill={"#16466f"} height={"34"} rx={"6"} stroke={"#73c5ff"} width={"38"} x={"5"} y={"7"}></rect><path d={"M12 14h24M12 24h24M12 34h24"} stroke={"#79d6f5"}></path><circle cx={"16"} cy={"14"} fill={"#b4efff"} r={"3"} stroke={"none"}></circle><circle cx={"25"} cy={"24"} fill={"#b4efff"} r={"3"} stroke={"none"}></circle><circle cx={"33"} cy={"34"} fill={"#b4efff"} r={"3"} stroke={"none"}></circle></svg>
            </div>
            <span>{"Azure Event Hubs"}</span>
          </div>
          <div className={"techitem"}>
            <div className={"brand-icon"}>
              <svg aria-hidden={"true"} fill={"none"} stroke={"#57d8b2"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2.4"} viewBox={"0 0 48 48"}><path d={"M24 24c-6-10-10-12-15-9-10 5-5 20 5 18 5-1 9-7 10-9 6-10 10-12 15-9 10 5 5 20-5 18-5-1-9-7-10-9Z"} strokeWidth={"3.5"}></path><path d={"m35 13 5 1-2 5"}></path></svg>
            </div>
            <span>{"CI/CD"}</span>
          </div>
          <div className={"techitem"}>
            <div className={"brand-icon"}>
              <svg aria-hidden={"true"} fill={"none"} stroke={"#f05032"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2.4"} viewBox={"0 0 48 48"}><rect fill={"#f05032"} height={"32"} rx={"3"} stroke={"none"} transform={"rotate(45 24 24)"} width={"32"} x={"8"} y={"8"}></rect><path d={"M12 12 34 34M22 22v12"} stroke={"#fff"} strokeWidth={"3"}></path><circle cx={"22"} cy={"22"} fill={"#fff"} r={"3"} stroke={"none"}></circle><circle cx={"22"} cy={"34"} fill={"#fff"} r={"3"} stroke={"none"}></circle><circle cx={"34"} cy={"34"} fill={"#fff"} r={"3"} stroke={"none"}></circle></svg>
            </div>
            <span>{"Git"}</span>
          </div>
        </div>
      </div>
      <div className={"tech"}>
        <h4>{"AI & Tooling"}</h4>
        <div className={"techitems"}>
          <div className={"techitem"}>
            <div className={"brand-icon"}>
              <div className={"fallback-art"}>
                <svg aria-hidden={"true"} fill={"none"} stroke={"#d3c6f4"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2.4"} viewBox={"0 0 48 48"}><path d={"M9 15h30l4 9-5 11H10L5 24Z"} fill={"#24273a"}></path><rect height={"12"} rx={"4"} width={"12"} x={"10"} y={"17"}></rect><rect height={"12"} rx={"4"} width={"12"} x={"26"} y={"17"}></rect><path d={"M22 22h4M15 15l3-6m15 6-3-6m-13 29v4m14-4v4"}></path></svg>
              </div>
              <SiteImage alt={""} className={"remote-logo"} src={"https://api.iconify.design/simple-icons/githubcopilot.svg?color=%23e2d9ff"} fallback="logo" />
            </div>
            <span>{"GitHub Copilot"}</span>
          </div>
          <div className={"techitem"}>
            <div className={"brand-icon"}>
              <div className={"fallback-art"}>
                <svg aria-hidden={"true"} fill={"none"} stroke={"#e6a183"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2.4"} viewBox={"0 0 48 48"}><path d={"M24 24l18.00 0.00"}></path><path d={"M24 24l15.59 9.00"}></path><path d={"M24 24l9.00 15.59"}></path><path d={"M24 24l0.00 18.00"}></path><path d={"M24 24l-9.00 15.59"}></path><path d={"M24 24l-15.59 9.00"}></path><path d={"M24 24l-18.00 0.00"}></path><path d={"M24 24l-15.59 -9.00"}></path><path d={"M24 24l-9.00 -15.59"}></path><path d={"M24 24l-0.00 -18.00"}></path><path d={"M24 24l9.00 -15.59"}></path><path d={"M24 24l15.59 -9.00"}></path></svg>
              </div>
              <SiteImage alt={""} className={"remote-logo"} src={"https://api.iconify.design/simple-icons/claudecode.svg?color=%23d97757"} fallback="logo" />
            </div>
            <span>{"Claude Code"}</span>
          </div>
          <div className={"techitem"}>
            <div className={"brand-icon"}>
              <svg aria-hidden={"true"} fill={"none"} stroke={"#b9a2ff"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2.4"} viewBox={"0 0 48 48"}><rect fill={"#30284c"} height={"12"} rx={"3"} width={"14"} x={"17"} y={"3"}></rect><rect height={"12"} rx={"3"} width={"14"} x={"3"} y={"31"}></rect><rect height={"12"} rx={"3"} width={"14"} x={"31"} y={"31"}></rect><path d={"M24 15v8H10v8m14-8h14v8"}></path><path d={"m24 6 1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5Z"} fill={"#d4c2ff"} stroke={"none"}></path></svg>
            </div>
            <span>{"LLM-powered Workflows"}</span>
          </div>
          <div className={"techitem"}>
            <div className={"brand-icon"}>
              <svg aria-hidden={"true"} fill={"none"} stroke={"#75b8ff"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2.4"} viewBox={"0 0 48 48"}><rect fill={"#252a42"} height={"24"} rx={"8"} width={"28"} x={"10"} y={"13"}></rect><path d={"M24 13V6M7 21v8m34-8v8M19 31h10"}></path><circle cx={"24"} cy={"5"} r={"2"}></circle><circle cx={"18"} cy={"23"} fill={"#9edafa"} r={"2"}></circle><circle cx={"30"} cy={"23"} fill={"#9edafa"} r={"2"}></circle></svg>
            </div>
            <span>{"AI Agents"}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
}
