import { Layout } from "../components/Layout";
import { useEffect } from "react";
import type { ComponentType } from "react";
export default function Article({ Content }: { Content: ComponentType }) {
  useEffect(() => { const id = decodeURIComponent(window.location.hash.slice(1)); if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView()); }, []);
  return <Layout reading><Content /></Layout>;
}
