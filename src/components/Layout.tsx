import type { ReactNode } from "react";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
export function Layout({ children, reading = false }: { children: ReactNode; reading?: boolean }) {
  return <><Header reading={reading} /><div className="shell"><Sidebar /><main className="main">{children}<footer className="foot">© Radhika</footer></main></div></>;
}
