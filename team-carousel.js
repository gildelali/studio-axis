document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector(".team-carousel");
  const track = document.querySelector(".team-track");
  const wrapper = document.querySelector(".team-track-wrapper");
  const prevBtn = document.querySelector(".team-arrow-prev");
  const nextBtn = document.querySelector(".team-arrow-next");
  const dotsContainer = document.querySelector(".team-dots");

  if (!carousel || !track || !wrapper || !prevBtn || !nextBtn || !dotsContainer) {
    return;
  }

  const cards = Array.from(track.children);
  let cardsPerView = 3;
  let currentIndex = 0;
  let autoplayTimer = null;

  const getCardsPerView = () => {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 992) return 2;
    return 3;
  };

  const maxIndex = () => Math.max(0, cards.length - cardsPerView);

  const renderDots = () => {
    dotsContainer.innerHTML = "";
    for (let i = 0; i <= maxIndex(); i++) {
      const dot = document.createElement("button");
      dot.className = "team-dot";
      dot.setAttribute("aria-label", `Ir al grupo ${i + 1}`);
      if (i === currentIndex) dot.classList.add("active");
      dot.addEventListener("click", () => goTo(i, true));
      dotsContainer.appendChild(dot);
    }
  };

  const update = () => {
    const percent = (100 / cardsPerView) * currentIndex;
    track.style.transform = `translateX(-${percent}%)`;

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === maxIndex();

    Array.from(dotsContainer.children).forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });
  };

  const goTo = (index, userTriggered) => {
    currentIndex = Math.min(Math.max(index, 0), maxIndex());
    update();
    if (userTriggered) restartAutoplay();
  };

  const next = (userTriggered) => {
    currentIndex = currentIndex >= maxIndex() ? 0 : currentIndex + 1;
    update();
    if (userTriggered) restartAutoplay();
  };

  const prev = (userTriggered) => {
    currentIndex = currentIndex <= 0 ? maxIndex() : currentIndex - 1;
    update();
    if (userTriggered) restartAutoplay();
  };

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const startAutoplay = () => {
    if (prefersReducedMotion) return;
    stopAutoplay();
    autoplayTimer = setInterval(() => next(false), 5000);
  };

  const stopAutoplay = () => {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  };

  const restartAutoplay = () => {
    stopAutoplay();
    startAutoplay();
  };

  const setup = () => {
    cardsPerView = getCardsPerView();
    currentIndex = Math.min(currentIndex, maxIndex());
    renderDots();
    update();
  };

  nextBtn.addEventListener("click", () => next(true));
  prevBtn.addEventListener("click", () => prev(true));

  /*==============================
    Drag / Swipe
    Same click-and-drag interaction shown in carrusel-cards.html,
    using Pointer Events so mouse drag and touch swipe share one
    code path. touch-action: pan-y (set in CSS) leaves vertical
    page scroll alone while horizontal drag is captured here.
  ==============================*/

  let isDragging = false;
  let dragStartX = 0;
  let dragDeltaX = 0;

  const currentPercent = () => (100 / cardsPerView) * currentIndex;

  const applyDragTransform = () => {
    track.style.transform = `translateX(calc(-${currentPercent()}% + ${dragDeltaX}px))`;
  };

  const onDragStart = (clientX, pointerId) => {
    isDragging = true;
    dragStartX = clientX;
    dragDeltaX = 0;
    track.style.transition = "none";
    wrapper.classList.add("is-dragging");
    stopAutoplay();
    if (pointerId !== undefined) wrapper.setPointerCapture(pointerId);
  };

  const onDragMove = (clientX) => {
    if (!isDragging) return;
    dragDeltaX = clientX - dragStartX;
    applyDragTransform();
  };

  const onDragEnd = () => {
    if (!isDragging) return;
    isDragging = false;
    wrapper.classList.remove("is-dragging");
    track.style.transition = "";

    const cardWidth = wrapper.offsetWidth / cardsPerView;
    const threshold = cardWidth / 4;

    if (dragDeltaX < -threshold) {
      next(true);
    } else if (dragDeltaX > threshold) {
      prev(true);
    } else {
      update();
    }
    dragDeltaX = 0;
  };

  wrapper.addEventListener("pointerdown", (e) => onDragStart(e.clientX, e.pointerId));
  wrapper.addEventListener("pointermove", (e) => onDragMove(e.clientX));
  wrapper.addEventListener("pointerup", onDragEnd);
  wrapper.addEventListener("pointercancel", onDragEnd);
  wrapper.addEventListener("pointerleave", () => {
    if (isDragging) onDragEnd();
  });

  carousel.setAttribute("tabindex", "0");
  carousel.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") next(true);
    if (e.key === "ArrowLeft") prev(true);
  });

  carousel.addEventListener("mouseenter", stopAutoplay);
  carousel.addEventListener("mouseleave", startAutoplay);
  carousel.addEventListener("focusin", stopAutoplay);
  carousel.addEventListener("focusout", startAutoplay);

  window.addEventListener("resize", setup);

  setup();
  startAutoplay();
});
