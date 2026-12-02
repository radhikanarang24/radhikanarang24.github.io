import { useState, type ImgHTMLAttributes } from "react";
type Props = ImgHTMLAttributes<HTMLImageElement> & { fallback?: "figure" | "logo"; hideDiagramOnLoad?: boolean };
export function SiteImage({ fallback, hideDiagramOnLoad, className, ...props }: Props) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  if (failed && fallback === "logo") return null;
  return <img {...props} className={[className, loaded ? "loaded" : ""].filter(Boolean).join(" ")} hidden={failed}
    onLoad={event => { setLoaded(true); if (hideDiagramOnLoad) { const previous = event.currentTarget.previousElementSibling; if (previous instanceof HTMLElement) previous.hidden = true; } }}
    onError={event => { if (fallback === "figure") event.currentTarget.closest("figure")?.classList.add("image-unavailable"); setFailed(true); }} />;
}
