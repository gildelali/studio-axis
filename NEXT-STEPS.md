# Next steps

Updated 3 December 2026. Delete this file once everything below is done.

## Done

The privacy work (pull request #4) is merged and live on alm-area.com and the Vercel mirror (studio-axis-ten.vercel.app):

- No phone number on any page.
- The visible email is the placeholder `hola@studioaxis.example`.
- Both forms send through a FormSubmit random ID. Both have been tested on the live site, and both reach the owner's inbox.

## Rules for working on this repo

- Never put the owner's real email or phone number in any committed file or in `dist/`.
- Don't change the design or the Spanish copy without asking. The owner isn't a native Spanish speaker, so flag Spanish that looks wrong.
- Edit generated pages (`proyectos/`, `blog/`, `legal/`) through `content/*.mjs` or `scripts/generate-pages.mjs`, then run `npm run generate`.
- Run `npm run build` and confirm it passes before every commit. Show a summary before pushing or merging.

## Still open

1. **Public contact email.** `hola@studioaxis.example` can't receive mail, but the form error message and the privacy page tell visitors to write to it.
   - The suggested fix is a separate free inbox just for the site, so any spam stays out of the owner's personal inbox.
   - To switch, change `SITE_EMAIL` in `site-config.js` and the same address in the five hand-written pages (index, studio, projects, blog, contact). `npm run generate` stops with an error if they don't match.
2. **Optional wording fix.** The three blog cards on the home page use slightly different titles from the articles they link to (for example "Cómo la luz natural transforma los interiores" against "…da forma a los espacios interiores"). Pick one wording.
3. **Moving to studio.gilbertdelali.com.** Change line 15 of `vite.config.js` to `const CANONICAL_URL = "https://studio.gilbertdelali.com/";` (keep the trailing slash).
   - If that domain is served by FTP rather than Vercel or Cloudflare, also set `BASE_PATH` on line 16 to `"/"`.
   - FormSubmit will send one more activation email for the new domain. Click it, then test both forms.
4. **Old details in git history.** The old phone number and email remain in the repo's earlier commits on GitHub. Removing them means rewriting history and force-pushing, which is a separate decision.
