# Next steps (handoff note)

Written 2 December 2026, at the end of a session on the Windows PC. Delete this file once everything below is done.

## Where things stand

All of this work is on the branch **`privacy-and-predeploy`**, pushed to GitHub. It is **not merged into `main`**, so the Vercel mirror and alm-area.com still show the old site, including the old phone number and email.

What the branch contains:

- **Personal details removed:** the phone number is gone from every page. The visible email is now the placeholder `hola@studioaxis.example`, set as `SITE_EMAIL` in `site-config.js`.
- **Forms:** both forms send to `FORM_ENDPOINT` in `site-config.js`. It still holds the placeholder, so the forms show their error message until you add your FormSubmit ID.
  - They also show the error message if FormSubmit replies `success: "false"`.
- **Contact page:** the info grid is now 2 columns, because the phone card was removed.
- **Accessibility:** repeated links such as "Ver proyecto" and "Leer artículo" have `aria-label`s that include the card title.
- **Image sizes:** every `<img>` has its real `width`/`height`.
  - `scripts/image-size.mjs` reads the sizes, and the generator adds them automatically.
  - `img { height: auto }` keeps the CSS sizing unchanged.
- **Hosting:** in `vite.config.js`, `BASE_PATH` is `/` when the build runs on Vercel or Cloudflare Pages.
- **README:** updated to describe `site-config.js` and the email check.

Checked before pushing:

- `npm run generate` and `npm run build` run with no errors or warnings.
- No real phone number or email anywhere, including `dist/`.
- The layout is identical at 1440, 768 and 375px.
- The form error and success paths both work.

## On the Mac: pick up the work

```bash
git clone https://github.com/gildelali/studio-axis.git   # or, in an existing clone: git fetch
cd studio-axis
git switch privacy-and-predeploy
npm install          # needed on a new machine (sharp installs a macOS build)
npm run dev          # open the address it prints, ending in /wl/gilbert/studioaxis/
```

Pages to look at: home, contact (2 info cards, footer with only the email), blog, `legal/aviso-legal.html`, and one project page.

## To do, in order

1. **Get your FormSubmit ID without committing your real email**
   1. In `site-config.js`, temporarily change the end of `FORM_ENDPOINT` to your real email: `https://formsubmit.co/ajax/YOUR-EMAIL`.
   2. With `npm run dev` running, send the contact form once.
   3. Click the activation link that FormSubmit emails you. It then gives you your random ID (a string like `a1b2c3…`).
   4. Put that ID in place of your email: `https://formsubmit.co/ajax/YOUR-ID`.
   5. Run `git diff site-config.js`. It must show only the ID, not your email, before you commit.
2. **Decide on the public contact email.** `hola@studioaxis.example` can't receive mail, but the form error message and the privacy page tell visitors to write to it.
   - To use a real address, change `SITE_EMAIL` in `site-config.js` and the same address in the five hand-written pages (index, studio, projects, blog, contact).
   - `npm run generate` stops with an error if they don't match.
3. **Optional wording fix.** The three blog cards on the home page use slightly different titles from the articles they link to (for example "Cómo la luz natural transforma los interiores" against "…da forma a los espacios interiores"). Pick one wording.
4. **Commit, push and merge**
   ```bash
   git add -A
   git commit -m "Set FormSubmit endpoint ID"
   git push
   gh pr create --fill      # then merge it on GitHub (or: gh pr merge --merge)
   ```
   Merging into `main` redeploys the Vercel mirror (studio-axis-ten.vercel.app).
5. **Build and upload to alm-area.com**
   ```bash
   git switch main && git pull
   npm run build
   ```
   Upload the **contents** of `dist/` (not the folder) to `/wl/gilbert/studioaxis/` over FTP, replacing the old files.
6. **Check the live site** (hard refresh: Cmd+Shift+R)
   - The footer shows only the email, plus the GitHub and email icons.
   - The contact page shows two info cards.
   - Sending each form once (contact page, and the newsletter on the blog page) reaches your inbox.
7. **Later, when moving to studio.gilbertdelali.com:** change line 15 of `vite.config.js` to `const CANONICAL_URL = "https://studio.gilbertdelali.com/";` (keep the trailing slash).
   - If that domain is served by FTP rather than Vercel or Cloudflare, also set `BASE_PATH` on line 16 to `"/"`.
8. **Still public:** the old phone number and email remain in the repo's earlier commits on GitHub. Removing them means rewriting history and force-pushing, which is a separate decision.
