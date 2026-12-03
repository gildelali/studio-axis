/*
  Page generator
  Builds the project, blog-article and legal pages from the data in
  content/*.mjs, reusing the header and footer from index.html so
  every page stays in sync with the hand-written ones.

  Run:  node scripts/generate-pages.mjs   (also runs before dev/build)
  Output: proyectos/*.html, blog/*.html, legal/*.html
*/

import fs from "fs";
import path from "path";
import { projects } from "../content/projects.mjs";
import { articles } from "../content/articles.mjs";
import { legalPages, AUTHOR } from "../content/legal.mjs";
import { SITE_EMAIL } from "../site-config.js";
import { addImageSizes } from "./image-size.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const index = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");

// The hand-written pages hold the contact email as literal text (and the
// generated pages copy their footer from index.html), so stop here if any
// of them no longer matches SITE_EMAIL in site-config.js.
for (const page of ["index.html", "studio.html", "projects.html", "blog.html", "contact.html"]) {
  const html = fs.readFileSync(path.join(ROOT, page), "utf8");
  const stale = [...html.matchAll(/mailto:([^"?]+)/g)].map((m) => m[1]).filter((e) => e !== SITE_EMAIL);
  if (stale.length) {
    throw new Error(`${page} links to ${[...new Set(stale)].join(", ")} but SITE_EMAIL is ${SITE_EMAIL}. Update the page.`);
  }
}

const TEAM = {
  "Mikel Olano": { img: "mikelolano.webp", role: "Fundador y arquitecto principal" },
  "Daniel Mora": { img: "danielmora.webp", role: "Arquitecto sénior" },
  "Ainhoa Allende": { img: "ainhoaallende.webp", role: "Diseñadora de interiores" },
  "Sofía Reyes": { img: "sofiareyes.webp", role: "Diseñadora de interiores" },
  "Raúl Vidal": { img: "raulvidal.webp", role: "Coordinador de estudio" },
};

// How each category reads after "Proyecto" in meta descriptions:
// adjectives stay as they are, nouns need "de" ("Proyecto de renovación").
const CATEGORY_PHRASE = { Interiorismo: "de interiorismo", "Renovación": "de renovación" };

const MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const formatDate = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} de ${MONTHS[m - 1]} de ${y}`;
};

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* ---------- shared chrome taken from index.html ---------- */

// Prefix relative links so they work from a sub-folder.
const prefixLinks = (html) =>
  html.replace(/(href|src)="(?!https?:|mailto:|tel:|#|\/)([^"]+)"/g, '$1="../$2"');

const between = (src, start, end) => {
  const a = src.indexOf(start);
  const b = src.indexOf(end, a);
  if (a < 0 || b < 0) throw new Error(`Could not find ${start} in index.html`);
  return src.slice(a, b);
};

const headerRaw = between(index, '<div class="scroll-progress">', '<main id="main-content">');
const footerRaw = between(index, '<footer class="site-footer">', "<script");

const header = (active) =>
  prefixLinks(headerRaw)
    .replace(' class="active"', "")
    .replace(`<a href="../${active}">`, `<a href="../${active}" class="active">`);

const footer = prefixLinks(footerRaw);

/* ---------- head ---------- */

const head = ({ title, description, url, type = "website", jsonLd = [] }) => `<!doctype html>
<html lang="es" data-depth="1">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="light" />

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Marcellus&family=Poppins:ital,wght@0,400;0,500;0,600;0,700;0,900;1,400&display=swap"
      rel="stylesheet"
    />
    <link
      rel="stylesheet"
      href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
    />

    <link rel="stylesheet" href="../style.css" />
    <link rel="stylesheet" href="../menu.css" />

    <title>${esc(title)} | Studio Axis</title>
    <meta name="description" content="${esc(description)}" />
    <link rel="icon" href="/favicon.ico" sizes="48x48" />
    <link rel="icon" type="image/png" sizes="512x512" href="/icon-512.png" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

    <meta property="og:title" content="${esc(title)} | Studio Axis" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:type" content="${type}" />
    <meta property="og:image" content="%SITE_URL%og-image.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:url" content="%SITE_URL%${url}" />
    <meta property="og:site_name" content="Studio Axis" />
    <meta property="og:locale" content="es_ES" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)} | Studio Axis" />
    <meta name="twitter:image" content="%SITE_URL%og-image.jpg" />

    <link rel="canonical" href="%SITE_URL%${url}" />
    <meta name="robots" content="index, follow" />
    <meta name="theme-color" content="#1c1c1c" />
${jsonLd
  .map(
    (o) =>
      `    <script type="application/ld+json">\n    ${JSON.stringify(o, null, 2).replace(/\n/g, "\n    ")}\n    </script>`
  )
  .join("\n")}
  </head>

  <body>
    `;

const breadcrumbLd = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, url], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: `%SITE_URL%${url}`,
  })),
});

const scripts = `
    <script type="module" src="../menu.js"></script>
    <script type="module" src="../animations.js"></script>
    <script type="module" src="../notice.js"></script>
  </body>
</html>
`;

const hero = ({ image, alt, crumbs, eyebrow, title, lead = "", meta = "" }) => `
      <section class="projects-hero">
        <img class="projects-hero-bg" src="../img/${image}" alt="${esc(alt)}" fetchpriority="high" />

        <div class="projects-hero-overlay">
          <div class="container">
            <p class="breadcrumb reveal">
              ${crumbs}
            </p>

            <div class="projects-hero-content">
              <p class="general-eyebrow text-gold reveal" style="text-align: center">${esc(eyebrow)}</p>
              <h1 class="reveal reveal-delay-1">${esc(title)}</h1>
              ${lead ? `<p class="reveal reveal-delay-2">${esc(lead)}</p>` : ""}
              ${meta}
            </div>
          </div>
        </div>
      </section>`;

const finalCta = (heading) => `
      <section class="final-cta">
        <img class="final-cta-bg" src="../img/footer1.webp" alt="Fachada arquitectónica con luz cálida al atardecer" loading="lazy" />
        <div class="final-cta-overlay">
          <div class="container">
            <div class="final-cta-content">
              <h2 class="final-cta-title heading-l reveal">${heading}</h2>
              <a href="../contact.html" class="btn btn-secondary cta-button reveal reveal-delay-1">Solicitar una consulta</a>
            </div>
          </div>
        </div>
      </section>`;

// Every <img> gets the real pixel width/height of its file, so the
// browser reserves the space before it loads (CSS still sets the size).
const write = (dir, slug, html) => {
  const out = path.join(ROOT, dir);
  fs.mkdirSync(out, { recursive: true });
  const sized = addImageSizes(html, (src) => path.join(out, src));
  fs.writeFileSync(path.join(out, `${slug}.html`), sized);
};

// Remove pages whose data entry no longer exists.
const clean = (dir, slugs) => {
  const out = path.join(ROOT, dir);
  if (!fs.existsSync(out)) return;
  for (const f of fs.readdirSync(out)) {
    if (f.endsWith(".html") && !slugs.includes(f.replace(/\.html$/, ""))) fs.unlinkSync(path.join(out, f));
  }
};

/* ---------- project pages ---------- */

projects.forEach((p, i) => {
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const url = `proyectos/${p.slug}.html`;
  const [g1, g2] = p.gallery;

  const html =
    head({
      title: `${p.title}, ${p.location}`,
      description: `${p.summary} Proyecto ${CATEGORY_PHRASE[p.category] ?? p.category.toLowerCase()} de ${p.area} en ${p.location}.`,
      url,
      jsonLd: [breadcrumbLd([["Inicio", ""], ["Proyectos", "projects.html"], [p.title, url]])],
    }) +
    header("projects.html") +
    `<main id="main-content">` +
    hero({
      image: p.image,
      alt: p.alt,
      crumbs: `<a href="../index.html">Inicio</a> / <a href="../projects.html">Proyectos</a> / ${esc(p.title)}`,
      eyebrow: `${p.category} · ${p.location}`,
      title: p.title,
      lead: p.summary,
    }) +
    `
      <section class="featured-project">
        <div class="container">
          <div class="featured-project-grid">
            <div class="featured-project-image reveal">
              <img src="../img/${g1.src}" alt="${esc(g1.alt)}" loading="lazy" />
            </div>

            <div class="featured-project-content reveal reveal-delay-1">
              <span class="general-eyebrow text-gold">Ficha del proyecto</span>
              <h2 class="featured-project-title heading-l" style="margin-top: 16px">${esc(p.title)}</h2>

              <div class="featured-project-meta">
                ${[
                  ["Ubicación", `${p.location}, España`],
                  ["Año", p.year],
                  ["Categoría", p.category],
                  ["Superficie", p.area],
                  ["Duración", p.duration],
                  ["Cliente", p.client],
                ]
                  .map(
                    ([k, v]) => `<div class="featured-project-meta-row">
                  <span class="featured-project-meta-label">${k}</span>
                  <span class="featured-project-meta-value">${esc(v)}</span>
                </div>`
                  )
                  .join("\n                ")}
              </div>

              <div class="featured-project-story">
                <h3>El reto</h3>
                <p>${esc(p.challenge)}</p>
                <h3>La solución</h3>
                <p>${esc(p.solution)}</p>
                <h3>El resultado</h3>
                <p>${esc(p.result)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="article-section related-section">
        <div class="container">
          <div class="article-body project-detail-text reveal">
            <h2 style="margin-top: 0">Sobre el proyecto</h2>
            ${p.body.map((t) => `<p>${esc(t)}</p>`).join("\n            ")}
            <div class="project-materials">
              <h3>Materiales principales</h3>
              <ul>
                ${p.materials.map((m) => `<li>${esc(m)}</li>`).join("\n                ")}
              </ul>
            </div>
          </div>

          <div class="project-gallery">
            <figure class="reveal"><img src="../img/${p.image}" alt="${esc(p.alt)}" loading="lazy" /></figure>
            <figure class="reveal reveal-delay-1"><img src="../img/${g2.src}" alt="${esc(g2.alt)}" loading="lazy" /></figure>
          </div>

          <nav class="project-nav" aria-label="Más proyectos">
            <a href="${prev.slug}.html"><span>← Proyecto anterior</span><strong>${esc(prev.title)}</strong></a>
            <a href="${next.slug}.html" class="project-nav-next"><span>Siguiente proyecto →</span><strong>${esc(next.title)}</strong></a>
          </nav>
        </div>
      </section>
` +
    finalCta("¿Tienes un proyecto<br />en mente?") +
    `
    </main>

    ` +
    footer +
    scripts;

  write("proyectos", p.slug, html);
});
clean("proyectos", projects.map((p) => p.slug));

/* ---------- blog articles ---------- */

const blogCard = (a) => `
            <article class="blog-card reveal">
              <a href="${a.slug}.html" class="blog-image">
                <img src="../img/${a.image}" alt="${esc(a.alt)}" loading="lazy" />
              </a>
              <div class="blog-content">
                <span class="blog-date">${formatDate(a.date)}</span>
                <h3 class="blog-title">${esc(a.title)}</h3>
                <p class="blog-excerpt">${esc(a.excerpt)}</p>
                <a href="${a.slug}.html" class="project-link" aria-label="Leer artículo: ${esc(a.title)}">
                  Leer artículo
                  <i class="fa-solid fa-arrow-right"></i>
                </a>
              </div>
            </article>`;

articles.forEach((a) => {
  const url = `blog/${a.slug}.html`;
  const member = TEAM[a.author];
  const related = [
    ...articles.filter((o) => o !== a && o.category === a.category),
    ...articles.filter((o) => o !== a && o.category !== a.category).sort((x, y) => y.date.localeCompare(x.date)),
  ].slice(0, 3);

  // Insert the optional figure after the second <h2> section.
  let body = a.body.trim();
  if (a.figure) {
    const fig = `<figure>
  <img src="../img/${a.figure.src}" alt="${esc(a.figure.alt)}" loading="lazy" />
  <figcaption>${esc(a.figure.caption)}</figcaption>
</figure>`;
    const h2s = [...body.matchAll(/<h2>/g)];
    const at = h2s[2] ? h2s[2].index : body.length;
    body = body.slice(0, at) + fig + "\n" + body.slice(at);
  }

  const html =
    head({
      title: a.title,
      description: a.excerpt,
      url,
      type: "article",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: a.title,
          description: a.excerpt,
          datePublished: a.date,
          inLanguage: "es",
          author: { "@type": "Person", name: a.author },
          publisher: { "@type": "Organization", name: "Studio Axis", url: "%SITE_URL%" },
          image: "%SITE_URL%og-image.jpg",
          mainEntityOfPage: `%SITE_URL%${url}`,
        },
        breadcrumbLd([["Inicio", ""], ["Blog", "blog.html"], [a.title, url]]),
      ],
    }) +
    header("blog.html") +
    `<main id="main-content">` +
    hero({
      image: a.image,
      alt: a.alt,
      crumbs: `<a href="../index.html">Inicio</a> / <a href="../blog.html">Blog</a> / ${esc(a.category)}`,
      eyebrow: a.category,
      title: a.title,
      meta: `<div class="page-hero-meta reveal reveal-delay-2">
                <span><i class="fa-regular fa-calendar"></i><time datetime="${a.date}">${formatDate(a.date)}</time></span>
                <span><i class="fa-regular fa-clock"></i>${a.readTime} minutos de lectura</span>
                <span><i class="fa-regular fa-user"></i>${esc(a.author)}</span>
              </div>`,
    }) +
    `
      <section class="article-section">
        <div class="container">
          <article class="article-body">
            <p><strong>${esc(a.excerpt)}</strong></p>
            ${body}
          </article>

          <div class="article-author">
            <img src="../img/${member.img}" alt="${esc(a.author)}" loading="lazy" />
            <p><strong>${esc(a.author)}</strong>${esc(member.role)} en Studio Axis</p>
          </div>

          <div class="article-back">
            <a href="../blog.html" class="project-link">
              <i class="fa-solid fa-arrow-left"></i>
              Volver al blog
            </a>
          </div>
        </div>
      </section>

      <section class="blog-preview related-section">
        <div class="container">
          <div class="blog-header reveal">
            <div>
              <span class="general-eyebrow text-gold">Sigue leyendo</span>
              <h2 class="general-title heading-l">Artículos <span class="text-gold">relacionados</span></h2>
            </div>
          </div>
          <div class="blog-grid">${related.map(blogCard).join("")}
          </div>
        </div>
      </section>
` +
    finalCta("¿Quieres aplicar estas ideas<br />a tu espacio?") +
    `
    </main>

    ` +
    footer +
    scripts;

  write("blog", a.slug, html);
});
clean("blog", articles.map((a) => a.slug));

/* ---------- legal pages ---------- */

legalPages.forEach((l) => {
  const url = `legal/${l.slug}.html`;
  const html =
    head({
      title: l.title,
      description: l.description,
      url,
      jsonLd: [breadcrumbLd([["Inicio", ""], [l.title, url]])],
    }) +
    header("__none__") +
    `<main id="main-content">` +
    hero({
      image: l.hero,
      alt: l.heroAlt,
      crumbs: `<a href="../index.html">Inicio</a> / ${esc(l.navLabel)}`,
      eyebrow: "Información legal",
      title: l.title,
      lead: `Última actualización: ${formatDate(l.updated)}`,
    }) +
    `
      <section class="article-section">
        <div class="container">
          <article class="article-body">
            ${l.body.trim()}
          </article>
        </div>
      </section>
    </main>

    ` +
    footer +
    scripts;

  write("legal", l.slug, html);
});
clean("legal", legalPages.map((l) => l.slug));

console.log(
  `Generated ${projects.length} project pages, ${articles.length} articles, ${legalPages.length} legal pages (author: ${AUTHOR.name}).`
);
