/*==============================
  Scroll Progress Bar
  Thin bar at the top of the viewport, width tracks how far down
  the page the visitor has scrolled.
==============================*/

const scrollProgress = document.querySelector(".scroll-progress");

if (scrollProgress) {
  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = percent + "%";
  };

  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
}

/*==============================
  Scroll Reveal
  Adds "is-visible" to any .reveal element once it enters
  the viewport, which triggers the CSS transition defined
  in style.css (section 10. ANIMATIONS).
==============================*/

const revealEls = document.querySelectorAll(".reveal");

if (revealEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/*==============================
  Stat Counters
  The HTML already holds each final value (e.g. "80+"), so the
  numbers are right without JS or with reduced motion. Otherwise
  each .stat-number is reset to 0 here and counts up to its
  data-count value once it scrolls into view.
==============================*/

const statEls = document.querySelectorAll(".stat-number");

const prefersReducedMotionStats = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (statEls.length && !prefersReducedMotionStats) {
  statEls.forEach((el) => {
    el.textContent = "0" + (el.dataset.suffix || "");
  });

  const animateCount = (el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    const suffix = el.dataset.suffix || "";

    const duration = 1500;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const value = Math.round(progress * target);
      el.textContent = value + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  const statObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          statObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  statEls.forEach((el) => statObserver.observe(el));
}

/*==============================
  Touch Tap Interactions
  Desktop relies on :hover for the value-card flip, the team-card
  lift, and the lift/zoom/reveal effects on the various card
  components (project, service, testimonial, blog, contact-info,
  mission-vision, simplified project cards). Touch devices (iOS
  Safari especially) don't reliably simulate hover on plain divs,
  so on touch we toggle the same classes on tap instead - tapping
  a card activates it and tapping elsewhere (or another card)
  closes it, mirroring what hover does on desktop.
==============================*/

const isTouchDevice = window.matchMedia("(hover: none) and (pointer: coarse)").matches;

if (isTouchDevice) {
  const setupTapToggle = (selector, activeClass) => {
    const items = document.querySelectorAll(selector);
    if (!items.length) return;

    items.forEach((item) => {
      item.addEventListener("click", (e) => {
        const isActive = item.classList.contains(activeClass);

        items.forEach((other) => other.classList.remove(activeClass));

        if (!isActive) {
          item.classList.add(activeClass);
        }

        e.stopPropagation();
      });
    });

    document.addEventListener("click", () => {
      items.forEach((item) => item.classList.remove(activeClass));
    });
  };

  setupTapToggle(".value-flip", "is-flipped");
  setupTapToggle(".team-card-inner", "is-active");
  setupTapToggle(".project-card", "is-active");
  setupTapToggle(".service-card", "is-active");
  setupTapToggle(".testimonial-card", "is-active");
  setupTapToggle(".blog-card", "is-active");
  setupTapToggle(".contact-info-card", "is-active");
  setupTapToggle(".mission-vision-card", "is-active");
  setupTapToggle(".project-card-simple", "is-active");
}

/*==============================
  Back to Top
  Fades in after scrolling past 400px, smooth-scrolls to top
  on click (instant jump instead if reduced motion is set).
==============================*/

const backToTopBtn = document.querySelector(".back-to-top");

if (backToTopBtn) {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  window.addEventListener("scroll", () => {
    backToTopBtn.classList.toggle("is-visible", window.scrollY > 400);
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  });
}
