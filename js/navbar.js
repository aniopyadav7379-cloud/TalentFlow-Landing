/* =========================================================
   navbar.js
   Sticky navbar on scroll, mobile menu toggle, and
   active-link highlighting for in-page sections.
========================================================= */

(function () {
  const navbar = document.querySelector(".navbar");
  const burger = document.querySelector(".navbar__burger");
  const mobileMenu = document.querySelector(".navbar__mobile");
  const overlay = document.querySelector(".navbar__overlay");
  const mobileLinks = document.querySelectorAll(".navbar__mobile a");

  if (!navbar) return;

  // --- Sticky shrink on scroll ---
  const onScroll = () => {
    if (window.scrollY > 12) {
      navbar.classList.add("is-scrolled");
    } else {
      navbar.classList.remove("is-scrolled");
    }
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // --- Mobile menu toggle ---
  function openMenu() {
    burger.classList.add("is-active");
    mobileMenu.classList.add("is-open");
    overlay.classList.add("is-visible");
    burger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeMenu() {
    burger.classList.remove("is-active");
    mobileMenu.classList.remove("is-open");
    overlay.classList.remove("is-visible");
    burger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (burger && mobileMenu && overlay) {
    burger.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.contains("is-open");
      isOpen ? closeMenu() : openMenu();
    });

    overlay.addEventListener("click", closeMenu);
    mobileLinks.forEach((link) => link.addEventListener("click", closeMenu));

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }

  // --- Active nav link highlight while scrolling ---
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".navbar__links a, .navbar__mobile a");

  if (sections.length && navLinks.length) {
    const highlightObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              const isMatch = link.getAttribute("href") === `#${id}`;
              link.classList.toggle("is-active", isMatch);
            });
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    sections.forEach((section) => highlightObserver.observe(section));
  }
})();
