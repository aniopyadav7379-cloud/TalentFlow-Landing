/* =========================================================
   scroll.js
   Smooth scroll for in-page anchors, a top scroll-progress
   bar, and the back-to-top button.
========================================================= */

(function () {
  // --- Smooth scroll for anchor links (accounts for fixed navbar) ---
  const navHeight = parseInt(
    getComputedStyle(document.documentElement).getPropertyValue("--nav-height") || "76",
    10
  );

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (targetId.length < 2) return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - (navHeight - 8);
      window.scrollTo({ top, behavior: "smooth" });
      history.pushState(null, "", targetId);
    });
  });

  // --- Scroll progress bar ---
  const progressBar = document.querySelector(".scroll-progress");
  if (progressBar) {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = `${pct}%`;
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
  }

  // --- Back to top button ---
  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    const toggleVisibility = () => {
      backToTop.classList.toggle("is-visible", window.scrollY > 480);
    };
    toggleVisibility();
    window.addEventListener("scroll", toggleVisibility, { passive: true });

    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
