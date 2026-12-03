/*==============================
  Site Config
  Contact details shared by the browser scripts and by
  scripts/generate-pages.mjs (proyectos/, blog/, legal/).

  The hand-written pages (index, studio, projects, blog, contact)
  contain SITE_EMAIL as literal text. If you change it here, update
  the mailto: links in those five files too. `npm run generate`
  stops with an error if any of them still has a different address.
==============================*/

export const SITE_EMAIL = "hola@studioaxis.example";

// TODO: paste your FormSubmit random endpoint ID in place of
// REPLACE_WITH_FORMSUBMIT_ID. FormSubmit emails you that ID after the
// first submission it receives at your address; using the ID keeps
// your real email address out of the public site code.
// Used by contact-form.js (contact form) and blog-filter.js (newsletter).
export const FORM_ENDPOINT =
  "https://formsubmit.co/ajax/04742c653d43af65a3d0e3901d50a932";

// False while FORM_ENDPOINT is empty or still holds the placeholder, so the
// forms show their error message instead of posting to a dead address.
export const isFormEndpointSet = () =>
  Boolean(FORM_ENDPOINT) && !FORM_ENDPOINT.includes("REPLACE_WITH");
