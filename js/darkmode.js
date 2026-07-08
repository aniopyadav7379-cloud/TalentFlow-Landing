/* =========================================================
   darkmode.js
   Theme switcher with localStorage persistence and
   respect for the user's OS-level preference on first visit.
========================================================= */

(function () {
  const STORAGE_KEY = "talentflow-theme";
  const root = document.documentElement;
  const toggles = document.querySelectorAll(".theme-toggle");

  function getPreferredTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    toggles.forEach((toggle) => {
      toggle.setAttribute("aria-checked", theme === "dark" ? "true" : "false");
    });
  }

  // Apply immediately to avoid a flash of the wrong theme
  applyTheme(getPreferredTheme());

  toggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem(STORAGE_KEY, next);
    });
  });
})();
