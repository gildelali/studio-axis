/*==============================
  Contact Form Validation
  Client-side validation for the contact form: required fields,
  a basic email pattern check, and a lenient phone check (only
  runs if the visitor typed something in that optional field).
  On success, shows a confirmation note and resets the form
  (no backend here - this is a static site).
==============================*/

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const submitNote = document.getElementById("form-submit-note");
  const submitBtn = document.getElementById("contact-submit");
  const submitLabel = submitBtn?.querySelector(".btn-label");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^[+()\d\s-]{7,}$/;

  const setError = (field, hasError) => {
    const group = field.closest(".form-group");
    if (group) {
      group.classList.toggle("has-error", hasError);
    }
  };

  const validateField = (field) => {
    const value = field.value.trim();

    if (field.hasAttribute("required") && value === "") {
      setError(field, true);
      return false;
    }

    if (field.type === "email" && value !== "" && !emailPattern.test(value)) {
      setError(field, true);
      return false;
    }

    if (
      field.type === "tel" &&
      value !== "" &&
      !phonePattern.test(value)
    ) {
      setError(field, true);
      return false;
    }

    setError(field, false);
    return true;
  };

  const fields = form.querySelectorAll("input, select, textarea");

  fields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.closest(".form-group")?.classList.contains("has-error")) {
        validateField(field);
      }
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let isValid = true;
    fields.forEach((field) => {
      if (!validateField(field)) {
        isValid = false;
      }
    });

    if (!isValid) {
      const firstError = form.querySelector(".form-group.has-error input, .form-group.has-error select, .form-group.has-error textarea");
      if (firstError) firstError.focus();
      if (submitNote) submitNote.classList.remove("is-visible");
      return;
    }

    // No backend on a static site - a brief loading state before the
    // confirmation makes the interaction feel real instead of instant.
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.add("is-loading");
    }
    if (submitLabel) submitLabel.textContent = "Enviando...";

    setTimeout(() => {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.classList.remove("is-loading");
      }
      if (submitLabel) submitLabel.textContent = "Enviar Mensaje";
      if (submitNote) submitNote.classList.add("is-visible");
      form.reset();
    }, 900);
  });
});
