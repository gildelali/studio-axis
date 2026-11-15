/*==============================
  Blog Filter
==============================*/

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
      const input = newsletterForm.querySelector("input");
      const button = newsletterForm.querySelector("button");
      if (input && button) {
        button.textContent = "¡Gracias por suscribirte!";
        button.disabled = true;
        input.disabled = true;
      }
    });
  }
});
