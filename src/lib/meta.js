import { useEffect } from "react";
import { SITE } from "../config.js";

// Sets the browser tab title and the search-engine description for each page
export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE.name}` : `${SITE.name} | Tarot Readings`;
    let m = document.querySelector('meta[name="description"]');
    if (!m) { m = document.createElement("meta"); m.name = "description"; document.head.appendChild(m); }
    m.content = description || SITE.tagline;
  }, [title, description]);
}
