import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import react from "@vitejs/plugin-react";
import { build } from "vite";

const SEO_BLOCK = /<!--seo-start-->[\s\S]*?<!--seo-end-->/;
const ROOT = '<div id="root"></div>';

/**
 * Writes one HTML file per route after the client build, with its own head
 * tags and rendered content, so crawlers don't depend on JavaScript.
 */
export default function prerender() {
  let config;

  return {
    name: "prerender",
    apply: "build",
    configResolved(resolved) {
      config = resolved;
    },
    closeBundle: {
      sequential: true,
      order: "post",
      async handler() {
        const outDir = path.resolve(config.root, config.build.outDir);
        const ssrDir = path.resolve(config.root, "node_modules/.prerender");

        try {
          await build({
            root: config.root,
            base: config.base,
            configFile: false,
            logLevel: "warn",
            plugins: [react()],
            // MUI and Emotion ship builds that Node can't import directly.
            ssr: { noExternal: true, external: ["react", "react-dom"] },
            build: {
              ssr: "src/entry-server.tsx",
              outDir: ssrDir,
              emptyOutDir: true,
              copyPublicDir: false,
              rollupOptions: { output: { entryFileNames: "entry.mjs" } },
            },
          });

          const entry = pathToFileURL(path.join(ssrDir, "entry.mjs")).href;
          const { renderPages } = await import(`${entry}?t=${Date.now()}`);
          const template = await readFile(
            path.join(outDir, "index.html"),
            "utf8"
          );
          if (!SEO_BLOCK.test(template) || !template.includes(ROOT)) {
            throw new Error("prerender: index.html is missing its markers");
          }

          for (const { file, head, body } of renderPages()) {
            const target = path.join(outDir, file);
            await mkdir(path.dirname(target), { recursive: true });
            await writeFile(
              target,
              template
                .replace(SEO_BLOCK, () => head)
                .replace(ROOT, () => `<div id="root">${body}</div>`)
            );
            config.logger.info(`prerendered ${file}`);
          }
        } finally {
          await rm(ssrDir, { recursive: true, force: true });
        }
      },
    },
  };
}
