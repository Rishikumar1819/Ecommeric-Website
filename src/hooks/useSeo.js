import { useEffect } from "react";
import { APP_CONFIG } from "../constants/config";

export function useSeo({ title, description, canonicalPath, structuredData } = {}) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${APP_CONFIG.brandName}` : APP_CONFIG.brandName;
    document.title = fullTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && description) {
      metaDesc.setAttribute("content", description);
    }

    const setMetaProperty = (property, content) => {
      if (!content) return;
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("property", property);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    setMetaProperty("og:title", fullTitle);
    if (description) setMetaProperty("og:description", description);
    setMetaProperty("og:type", "website");

    if (canonicalPath && typeof window !== "undefined") {
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.setAttribute("rel", "canonical");
        document.head.appendChild(canonical);
      }
      canonical.setAttribute("href", `${window.location.origin}${canonicalPath}`);
    }

    const existingScript = document.getElementById("shopzone-jsonld");
    if (structuredData) {
      const script = existingScript || document.createElement("script");
      script.id = "shopzone-jsonld";
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(structuredData);
      if (!existingScript) document.head.appendChild(script);
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [title, description, canonicalPath, structuredData]);
}
