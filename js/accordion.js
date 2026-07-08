/* =========================================================
   accordion.js — FAQ accordion
   Only one answer stays open at a time per accordion group.
========================================================= */

(function () {
  const groups = document.querySelectorAll(".faq-list");

  groups.forEach((group) => {
    const items = group.querySelectorAll(".faq-item");

    items.forEach((item) => {
      const question = item.querySelector(".faq-item__question");

      question.addEventListener("click", () => {
        const isOpen = item.classList.contains("is-open");

        items.forEach((other) => {
          other.classList.remove("is-open");
          other.querySelector(".faq-item__question").setAttribute("aria-expanded", "false");
        });

        if (!isOpen) {
          item.classList.add("is-open");
          question.setAttribute("aria-expanded", "true");
        }
      });
    });
  });
})();
