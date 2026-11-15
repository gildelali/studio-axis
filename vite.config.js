import { resolve } from "path";
import { defineConfig } from "vite";

// ---------------------------------------------------------------
// SITE SETTINGS - change these two lines if the site moves.
// SITE_ORIGIN: the domain only, no trailing slash.
// BASE_PATH:   the folder on the server, with slashes on both ends.
// Every canonical tag, og:url, og:image, sitemap.xml and
// robots.txt is generated from these at build time.
// ---------------------------------------------------------------
const SITE_ORIGIN = "https://example.com";
const BASE_PATH = "/wl/gilbert/studioaxis/";

const SITE_URL = SITE_ORIGIN + BASE_PATH;

const pages = {
  main: "index.html",
  studio: "studio.html",
  projects: "projects.html",
  contact: "contact.html",
  blog: "blog.html",
};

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
      const urls = Object.values(pages)
        .map((file) => {
          const loc = file === "index.html" ? SITE_URL : SITE_URL + file;
          const priority = file === "index.html" ? "1.0" : "0.8";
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
        Object.entries(pages).map(([name, file]) => [
          name,
          resolve(import.meta.dirname, file),
        ])
      ),
    },
  },
});
