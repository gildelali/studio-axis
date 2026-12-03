import { resolve } from "path";
import fs from "fs";
import { defineConfig } from "vite";

// ---------------------------------------------------------------
// SITE SETTINGS
// CANONICAL_URL: the main address Google should index. Every
//   canonical tag, og:url, og:image, sitemap.xml and robots.txt
//   is built from it, wherever the site is hosted.
// BASE_PATH: the folder the site is served from. Vercel and
//   Cloudflare Pages serve it from the domain root (they set
//   process.env.VERCEL / process.env.CF_PAGES during their builds);
//   a local build is for alm-area.com, which serves it from a sub-folder.
// ---------------------------------------------------------------
const CANONICAL_URL = "https://alm-area.com/wl/gilbert/studioaxis/";
const BASE_PATH = process.env.VERCEL || process.env.CF_PAGES ? "/" : "/wl/gilbert/studioaxis/";

const SITE_URL = CANONICAL_URL;

// Every HTML page: the five main pages plus the generated ones in
// proyectos/, blog/ and legal/ (see scripts/generate-pages.mjs).
const SUBFOLDERS = ["proyectos", "blog", "legal"];
const pages = [
  ...fs.readdirSync(import.meta.dirname).filter((f) => f.endsWith(".html")),
  ...SUBFOLDERS.flatMap((dir) =>
    fs.existsSync(resolve(import.meta.dirname, dir))
      ? fs
          .readdirSync(resolve(import.meta.dirname, dir))
          .filter((f) => f.endsWith(".html"))
          .map((f) => `${dir}/${f}`)
      : []
  ),
];

// Replaces %SITE_URL% in the HTML and writes robots.txt + sitemap.xml
// into dist/ so they ship with every build.
function seoFiles() {
  return {
    name: "seo-files",
    transformIndexHtml: {
      order: "pre",
      handler: (html) => html.replaceAll("%SITE_URL%", SITE_URL),
    },
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);
      const urls = pages
        .map((file) => {
          const loc = file === "index.html" ? SITE_URL : SITE_URL + file;
          const priority =
            file === "index.html" ? "1.0" : file.startsWith("legal/") ? "0.3" : file.includes("/") ? "0.6" : "0.8";
          return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
        })
        .join("\n");

      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });

      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}sitemap.xml\n`,
      });
    },
  };
}

export default defineConfig({
  base: BASE_PATH,
  plugins: [seoFiles()],
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        pages.map((file) => [
          file.replace(/\.html$/, "").replace("/", "-"),
          resolve(import.meta.dirname, file),
        ])
      ),
    },
  },
});
