/*==============================
  FAQ Accordion
  Only one answer open at a time. Answer height animates via
  max-height (set from scrollHeight so it works for any length
  of text without hardcoding a value in CSS).
==============================*/

document.addEventListener("DOMContentLoaded", () => {
  const faqItems = document.querySelectorAll(".faq-item");
  if (!faqItems.length) return;

  const closeItem = (item) => {
    const answer = item.querySelector(".faq-answer");
    item.classList.remove("is-open");
    item.querySelector(".faq-question")?.setAttribute("aria-expanded", "false");
    if (answer) answer.style.maxHeight = null;
  };

  const openItem = (item) => {
    const answer = item.querySelector(".faq-answer");
    item.classList.add("is-open");
    item.querySelector(".faq-question")?.setAttribute("aria-expanded", "true");
    if (answer) answer.style.maxHeight = answer.scrollHeight + "px";
  };

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    if (!question) return;

    question.setAttribute("type", "button");

    if (item.classList.contains("is-open")) {
      openItem(item);
    } else {
      question.setAttribute("aria-expanded", "false");
    }

    question.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");

      faqItems.forEach((otherItem) => {
        if (otherItem !== item) closeItem(otherItem);
      });

      if (isOpen) {
        closeItem(item);
      } else {
        openItem(item);
      }
    });
  });
});
