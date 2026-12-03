# Studio Axis

**Live site:** https://alm-area.com/wl/gilbert/studioaxis/  
**Mirror (Vercel):** https://studio-axis-ten.vercel.app

A multi-page website for **Studio Axis**, a *fictional* architecture and interior design studio based in Donostia-San Sebastián. Designed and built by **Gilbert Delali Cudjoe** as a portfolio project. All projects, team members, testimonials and articles are invented.

Built with plain HTML, CSS and JavaScript, bundled with [Vite](https://vitejs.dev/).

## What's inside

- **5 main pages:** home, studio/team, projects, blog and contact
- **12 project case studies** (`proyectos/`), **11 blog articles** (`blog/`) and **3 legal pages** (`legal/`), generated from data in `content/`
- Responsive layout with mobile navigation, scroll-reveal animations, carousels and filters
- Working contact and newsletter forms, sent by email through [FormSubmit](https://formsubmit.co)
- Portfolio notice banner. No tracking cookies.
- Accessibility: skip link, `prefers-reduced-motion` support, decorative city ticker hidden from screen readers. Stat counters keep their final values in the HTML, so they read correctly without JavaScript or with reduced motion.
- SEO: unique titles and descriptions, canonical URLs, Open Graph and Twitter cards, JSON-LD structured data (organization, FAQ, blog posts, breadcrumbs), generated `sitemap.xml` and `robots.txt`
- Images optimised to WebP (13.5 MB → 6 MB)

## Project structure

```
content/            data for generated pages (projects, articles, legal)
scripts/
  generate-pages.mjs  builds proyectos/, blog/ and legal/ from content/
  optimize-images.mjs converts images to resized WebP
  image-size.mjs      reads image sizes so every <img> gets width/height
img/                optimised images
public/             files copied as-is (favicon, app icons, social share image)
site-config.js      contact email (SITE_EMAIL) and form address (FORM_ENDPOINT)
*.html *.css *.js   main pages, styles and scripts
```

## Development

```bash
npm install
npm run dev      # regenerate pages + local dev server
npm run build    # regenerate pages + production build into dist/
```

The main URL is set once in `vite.config.js` (`CANONICAL_URL`); canonical tags, social tags and the sitemap always point there. `BASE_PATH` switches automatically: `/` on Vercel, `/wl/gilbert/studioaxis/` otherwise.

- **alm-area.com:** run `npm run build` and upload the contents of `dist/` (not the folder itself) to `/wl/gilbert/studioaxis/` over FTP, replacing the old files.
- **Vercel:** deploys automatically on every push to `main`.

## Editing content

The pages in `proyectos/`, `blog/` and `legal/` are generated. Edit `content/*.mjs` or `scripts/generate-pages.mjs`, never the generated HTML, then run `npm run generate` (or `dev`/`build`). Their header and footer are copied from `index.html`, so footer changes go there.

The contact email and the form address live in `site-config.js`: `SITE_EMAIL` (used by the generated pages and the form error message) and `FORM_ENDPOINT` (the FormSubmit URL used by the contact and newsletter forms). The five hand-written pages contain the email as plain text, and `npm run generate` stops with an error if any of them links to an address other than `SITE_EMAIL`, so change both together.

The site is in Spanish (Spain). To keep the copy consistent:

- **Sentence case** for headings, buttons, labels and page titles: only the first word and proper nouns are capitalised ("Creando espacios atemporales", "Saber más"). Brand, place and project names keep their capitals ("Villa Moderna"). Elements styled with CSS `text-transform: uppercase` still use sentence case in the HTML.
- **Terms:** "Interiorismo" for the interior design service and project category; project categories are Residencial, Comercial, Interiorismo and Renovación.
- **Separators:** a middle dot ` · ` between location parts ("Barcelona, España · 410 m²").
- **Dates:** "12 de julio de 2026", with lowercase month names.
- **Figures** must agree across pages: founded in 2012, 80+ projects, 120+ clients (home, studio page and the "Celebrando 80 proyectos" article).
- **People photos** in `img/` are named after the person (`Inaki_Etxeberria.webp`, `mikelolano.webp`). When you add or rename one, also update the `SMALL` list in `scripts/optimize-images.mjs` so it is resized as an avatar.

## Credits

- Design & development: Gilbert Delali Cudjoe
- Fonts: Marcellus and Poppins (Google Fonts, SIL Open Font License)
- Icons: Font Awesome Free
- Photos: free images from [Unsplash](https://unsplash.com) and [Pexels](https://www.pexels.com), used under the [Unsplash License](https://unsplash.com/license) and [Pexels License](https://www.pexels.com/license/). Thanks to all the photographers. If one of these is your photo and you'd like a named credit or removal, please open an issue.
