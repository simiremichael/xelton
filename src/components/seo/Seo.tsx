import { useEffect } from "react";
import { PageSeo, canonicalUrl, robotsContent } from "../../seo";

const setAttr = (selector: string, attr: string, value: string) =>
  document.head.querySelector(selector)?.setAttribute(attr, value);

const setCanonical = (url: string | null) => {
  let link = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]'
  );
  if (!url) {
    link?.remove();
    return;
  }
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.appendChild(link);
  }
  link.href = url;
};

/**
 * Keeps the head tags in step with client-side navigation. The initial HTML
 * of every page already has the right tags: see scripts/prerender.js.
 */
function Seo({ page }: { page: PageSeo }) {
  useEffect(() => {
    const url = canonicalUrl(page);
    document.title = page.title;
    setAttr('meta[name="description"]', "content", page.description);
    setAttr('meta[name="robots"]', "content", robotsContent(page));
    setCanonical(page.noindex ? null : url);
    setAttr('meta[property="og:url"]', "content", url);
    setAttr('meta[property="og:title"]', "content", page.title);
    setAttr('meta[property="og:description"]', "content", page.description);
  }, [page]);

  return null;
}

export default Seo;
