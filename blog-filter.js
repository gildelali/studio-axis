/*==============================
  Blog Filter
==============================*/

import { FORM_ENDPOINT, isFormEndpointSet } from "./site-config.js";

document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".pill-filter-btn");
  const blogCards = document.querySelectorAll("#blog-listing .blog-card");

  if (filterButtons.length && blogCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.dataset.filter;

        blogCards.forEach((card) => {
          const show = filter === "all" || card.dataset.category === filter;
          card.classList.toggle("pill-hidden", !show);
        });
      });
    });
  }

  /*==============================
    Newsletter Form
    No backend on a static site - just a friendly confirmation
    swap so the interaction feels complete.
  ==============================*/

  const newsletterForm = document.getElementById("newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector("input[type='email']");
      const button = newsletterForm.querySelector("button");
      if (!input || !button) return;
      if (!input.checkValidity()) {
        input.reportValidity();
        return;
      }

      const label = button.textContent;
      button.disabled = true;
      button.textContent = "Enviando...";

      // An unset or placeholder endpoint, an HTTP error, or a FormSubmit
      // reply of { success: "false" } all end in the alert below.
      Promise.resolve()
        .then(() => {
          if (!isFormEndpointSet()) throw new Error("FORM_ENDPOINT not set");
          return fetch(FORM_ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              email: input.value.trim(),
              _subject: "Studio Axis - nueva suscripción a la newsletter",
              _template: "table",
            }),
          });
        })
        .then(async (res) => {
          if (!res.ok) throw new Error(res.status);
          const reply = await res.json().catch(() => ({}));
          if (String(reply.success) === "false") throw new Error(reply.message);
          button.textContent = "¡Gracias por suscribirte!";
          input.disabled = true;
        })
        .catch(() => {
          button.disabled = false;
          button.textContent = label;
          alert("No se ha podido completar la suscripción. Inténtalo de nuevo más tarde.");
        });
    });
  }
});
