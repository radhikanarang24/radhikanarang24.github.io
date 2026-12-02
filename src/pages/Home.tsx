import { useEffect } from "react";
import { Layout } from "../components/Layout";
import { Hero } from "../components/Hero";
import { Technologies } from "../components/Technologies";
import { Career } from "../components/Career";
import { Writing } from "../components/Writing";
import { Contact } from "../components/Contact";
import { useWritingAlignment } from "../hooks/useWritingAlignment";
export default function Home() {
  useWritingAlignment();
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id && !id.includes("/")) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, []);
  return <Layout><section className="section" id="about"><Hero /><Technologies /></section><Career /><Writing /><Contact /></Layout>;
}
