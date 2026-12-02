import { useEffect } from "react";
export function useWritingAlignment() {
  useEffect(() => {
    const grid = document.querySelector<HTMLElement>(".articles"); if (!grid) return;
    let frame = 0; let width = -1; let disposed = false;
    function align() {
      frame = 0;
      const rows = new Map<number, HTMLElement[]>();
      for (const card of grid!.querySelectorAll<HTMLElement>("a.published-article")) {
        const h = card.querySelector<HTMLElement>("h4"); if (!h) continue;
        h.style.minHeight = "0"; const y = Math.round(card.getBoundingClientRect().top);
        const row = rows.get(y) ?? []; row.push(h); rows.set(y, row);
      }
      for (const row of rows.values()) if (row.length > 1) {
        const max = Math.max(...row.map(h => h.getBoundingClientRect().height)); row.forEach(h => { h.style.minHeight = `${max}px`; });
      }
    }
    function schedule() { if (!disposed && !frame) frame = requestAnimationFrame(align); }
    const observer = new ResizeObserver(entries => { const w = entries[0].contentRect.width; if (w !== width) { width = w; schedule(); } });
    observer.observe(grid); window.addEventListener("resize", schedule); document.fonts.ready.then(schedule); schedule();
    return () => { disposed = true; observer.disconnect(); window.removeEventListener("resize", schedule); cancelAnimationFrame(frame); };
  }, []);
}
