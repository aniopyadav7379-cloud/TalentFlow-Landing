/* =========================================================
   form.js — Contact form validation
   No backend here (static site), so on success we just show
   a confirmation state. Swap the "submit" section for a real
   fetch() call to TalentFlow AI's API when it's ready.
========================================================= */

(function () {
  const form = document.querySelector("#contact-form");
  if (!form) return;

  const successBox = form.querySelector(".form-success");

  const rules = {
    name: (v) => v.trim().length >= 2 || "Please enter your full name.",
    email: (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "Enter a valid email address.",
    company: (v) => v.trim().length >= 2 || "Please enter your company name.",
    message: (v) => v.trim().length >= 10 || "Message should be at least 10 characters.",
  };

  function showError(field, message) {
    const group = field.closest(".form-group");
    group.classList.add("has-error");
    const errorEl = group.querySelector(".form-error");
    if (errorEl) errorEl.textContent = message;
  }

  function clearError(field) {
    const group = field.closest(".form-group");
    group.classList.remove("has-error");
  }

  function validateField(field) {
    const rule = rules[field.name];
    if (!rule) return true;

    const result = rule(field.value);
    if (result === true) {
      clearError(field);
      return true;
    }
    showError(field, result);
    return false;
  }

  // Live validation as the user types, once a field has been touched
  Object.keys(rules).forEach((name) => {
    const field = form.elements[name];
    if (!field) return;
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.closest(".form-group").classList.contains("has-error")) {
        validateField(field);
      }
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let isValid = true;
    Object.keys(rules).forEach((name) => {
      const field = form.elements[name];
      if (field && !validateField(field)) isValid = false;
    });

    if (!isValid) {
      form.querySelector(".has-error input, .has-error textarea")?.focus();
      return;
    }

    // No backend on this static build — simulate a successful send.
    successBox.classList.add("is-visible");
    form.reset();

    setTimeout(() => {
      successBox.classList.remove("is-visible");
    }, 6000);
  });
})();
