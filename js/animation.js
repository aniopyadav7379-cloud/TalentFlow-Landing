/* =========================================================
   animation.js
   Scroll-triggered reveal animations. Elements carry a
   .reveal / .reveal-scale / .reveal-group class in the HTML;
   this file only toggles .is-visible once each enters view.
========================================================= */

(function () {
  const targets = document.querySelectorAll(".reveal, .reveal-scale, .reveal-group");
  if (!targets.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
})();
