import { useEffect, useState } from "react";
export function useActiveSection(reading: boolean) {
  const [active, setActive] = useState(reading ? "writing" : "about");
  useEffect(() => {
    if (reading) { setActive("writing"); return; }
    function update() {
      let id = "about";
      for (const section of document.querySelectorAll<HTMLElement>("main > .section")) if (section.getBoundingClientRect().top < 155) id = section.id;
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) id = "contact";
      setActive(id);
    }
    window.addEventListener("scroll", update, { passive: true }); window.addEventListener("resize", update); update();
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [reading]);
  return active;
}
