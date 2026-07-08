/* =========================================================
   main.js
   Every feature module (navbar.js, darkmode.js, accordion.js,
   slider.js, scroll.js, animation.js, form.js) is a
   self-invoking function that sets itself up on load, so this
   file just holds small, page-wide odds and ends and confirms
   load order in the console during development.
========================================================= */

(function () {
  document.documentElement.classList.add("js-ready");

  // Update footer year automatically
  const yearEl = document.querySelector("#current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
