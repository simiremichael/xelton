import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import { PageSeo, canonicalUrl, pages, robotsContent } from "./seo";

const escapeHtml = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const renderHead = (page: PageSeo) => {
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const url = canonicalUrl(page);
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<meta name="robots" content="${robotsContent(page)}">`,
    // A 404 is served at many URLs, so it must not claim a canonical one.
    page.noindex ? "" : `<link rel="canonical" href="${url}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
  ]
    .filter(Boolean)
    .join("\n    ");
};

export const renderPages = () =>
  Object.values<PageSeo>(pages).map((page) => ({
    file: page.file,
    head: renderHead(page),
    body: renderToString(
      <StaticRouter location={page.path}>
        <App />
      </StaticRouter>
    ),
  }));
