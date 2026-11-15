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
- SEO: unique titles and descriptions, canonical URLs, Open Graph and Twitter cards, JSON-LD structured data (organization, FAQ, blog posts, breadcrumbs), generated `sitemap.xml` and `robots.txt`
- Images optimised to WebP (13.5 MB → 6 MB)

## Project structure

```
content/            data for generated pages (projects, articles, legal)
scripts/
  generate-pages.mjs  builds proyectos/, blog/ and legal/ from content/
  optimize-images.mjs converts images to resized WebP
img/                optimised images
public/             files copied as-is (social share image)
*.html *.css *.js   main pages, styles and scripts
```

## Development

```bash
npm install
npm run dev      # regenerate pages + local dev server
npm run build    # regenerate pages + production build into dist/
```

The main URL is set once in `vite.config.js` (`CANONICAL_URL`); canonical tags, social tags and the sitemap always point there. `BASE_PATH` switches automatically: `/` on Vercel, `/wl/gilbert/studioaxis/` otherwise.

- **alm-area.com:** run `npm run build` and upload the contents of `dist/` over FTP.
- **Vercel:** deploys automatically on every push to `main`.

## Credits

- Design & development: Gilbert Delali Cudjoe
- Fonts: Marcellus and Poppins (Google Fonts, SIL Open Font License)
- Icons: Font Awesome Free
- Photos: free images from [Unsplash](https://unsplash.com) and [Pexels](https://www.pexels.com), used under the [Unsplash License](https://unsplash.com/license) and [Pexels License](https://www.pexels.com/license/). Thanks to all the photographers. If one of these is your photo and you'd like a named credit or removal, please open an issue.
