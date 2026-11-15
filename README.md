# Studio Axis

Static multi-page website for **Studio Axis**, a fictional architecture and interior design studio based in Donostia-San Sebastián. Built with plain HTML, CSS and JavaScript, bundled with [Vite](https://vitejs.dev/).

## Pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| Studio / team | `studio.html` |
| Projects | `projects.html` |
| Blog | `blog.html` |
| Contact | `contact.html` |

## Features

- Responsive layout with mobile navigation
- Scroll-reveal animations, animated stat counters, scroll progress bar
- Portfolio and team carousels, project and blog filters
- FAQ accordion and client-side contact form validation
- SEO: per-page meta descriptions, canonical URLs, Open Graph / Twitter cards, JSON-LD structured data, generated `sitemap.xml` and `robots.txt`

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
```

The live URL is set once in `vite.config.js` (`SITE_ORIGIN` and `BASE_PATH`). Canonical tags, social tags, the sitemap and robots.txt are all generated from it.

## Credits

Photos are used for educational purposes. Testimonials, team members and contact details are placeholders.
