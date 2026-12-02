/*==============================
  Contact Form Validation
  Client-side validation for the contact form: required fields,
  a basic email pattern check, and a lenient phone check (only
  runs if the visitor typed something in that optional field).
  On success, sends the message through FormSubmit (an email
  relay - see FORM_ENDPOINT below), then shows a confirmation note
  and resets the form.
==============================*/

export const FORM_ENDPOINT = "https://formsubmit.co/ajax/gildelali@gmail.com";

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

  const fields = form.querySelectorAll("input:not([name='_honey']), select, textarea");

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

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.add("is-loading");
    }
    if (submitLabel) submitLabel.textContent = "Enviando...";
    if (submitNote) submitNote.classList.remove("is-visible", "is-error");

    const data = Object.fromEntries(new FormData(form));
    data._subject = `Studio Axis - nuevo mensaje de ${data["first-name"]} ${data["last-name"]}`;
    data._replyto = data.email;
    data._template = "table";

    fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => {
        if (!res.ok) throw new Error(res.status);
        if (submitNote) {
          submitNote.textContent =
            "Gracias por escribirnos. Te responderemos en menos de 48 horas.";
        }
        form.reset();
      })
      .catch(() => {
        if (submitNote) {
          submitNote.textContent =
            "No se ha podido enviar el mensaje. Inténtalo de nuevo o escribe a gildelali@gmail.com.";
          submitNote.classList.add("is-error");
        }
      })
      .finally(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.classList.remove("is-loading");
        }
        if (submitLabel) submitLabel.textContent = "Enviar mensaje";
        if (submitNote) submitNote.classList.add("is-visible");
      });
  });
});
