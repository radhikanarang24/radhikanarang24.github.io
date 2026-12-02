import { useActiveSection } from "../hooks/useActiveSection";
import { siteUrl } from "../lib/paths";
const links = [["about", "Home"], ["career", "Experience"], ["writing", "Writing"], ["contact", "Contact"]] as const;
export function Header({ reading = false }: { reading?: boolean }) {
  const active = useActiveSection(reading);
  const href = (id: string) => reading ? siteUrl(`#${id}`) : `#${id}`;
  return <header className="top"><div className="top-inner">
    <a className="brand" href={href("about")}>Radhika</a>
    <nav className="nav" aria-label="Main navigation">
      {links.map(([id, label]) => <a key={id} className={active === id ? "active" : undefined} aria-current={active === id ? (reading ? "page" : "location") : undefined} href={href(id)}>{label}</a>)}
    </nav>
  </div></header>;
}
