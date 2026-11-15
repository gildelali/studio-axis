/*==============================
  Projects Filter
  Filters the 12 project cards by category. All matching cards
  show at once - no pagination, since a set this size (a curated
  boutique portfolio, not a catalog) reads better shown in full
  than split across pages. Filter changes fade cards out, swap
  the visible set, then fade back in rather than an instant swap.
==============================*/

document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".pill-filter-btn");
  const cards = document.querySelectorAll(
    "#projects-listing .project-card-simple"
  );

  if (!filterButtons.length || !cards.length) return;

  const FADE_MS = 300;

  const applyFilter = (filter) => {
    cards.forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("pill-hidden", !show);
    });
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.classList.contains("active")) return;

      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;

      cards.forEach((card) => card.classList.add("is-fading"));

      setTimeout(() => {
        applyFilter(filter);
        cards.forEach((card) => card.classList.remove("is-fading"));
      }, FADE_MS);
    });
  });
});
