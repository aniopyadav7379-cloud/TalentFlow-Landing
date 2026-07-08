/* =========================================================
   slider.js — Testimonials slider
   Prev/next controls, clickable dots, and gentle autoplay
   that pauses on hover or keyboard focus.
========================================================= */

(function () {
  const slider = document.querySelector(".testimonial-slider");
  if (!slider) return;

  const track = slider.querySelector(".testimonial-slider__track");
  const cards = Array.from(slider.querySelectorAll(".testimonial-card"));
  const dotsWrap = slider.querySelector(".testimonial-slider__dots");
  const prevBtn = slider.querySelector(".testimonial-slider__arrow--prev");
  const nextBtn = slider.querySelector(".testimonial-slider__arrow--next");

  let current = 0;
  let autoplayId = null;
  const AUTOPLAY_MS = 6000;

  // Build dots
  cards.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Show testimonial ${i + 1}`);
    if (i === 0) dot.classList.add("is-active");
    dot.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  const dots = Array.from(dotsWrap.children);

  function goTo(index) {
    cards[current].classList.remove("is-active");
    dots[current].classList.remove("is-active");

    current = (index + cards.length) % cards.length;

    cards[current].classList.add("is-active");
    dots[current].classList.add("is-active");
  }

  function next() {
    goTo(current + 1);
  }

  function prev() {
    goTo(current - 1);
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayId = setInterval(next, AUTOPLAY_MS);
  }

  function stopAutoplay() {
    if (autoplayId) clearInterval(autoplayId);
  }

  prevBtn?.addEventListener("click", () => {
    prev();
    startAutoplay();
  });

  nextBtn?.addEventListener("click", () => {
    next();
    startAutoplay();
  });

  slider.addEventListener("mouseenter", stopAutoplay);
  slider.addEventListener("mouseleave", startAutoplay);
  slider.addEventListener("focusin", stopAutoplay);
  slider.addEventListener("focusout", startAutoplay);

  // Basic swipe support for touch devices
  let touchStartX = 0;
  track.addEventListener(
    "touchstart",
    (e) => (touchStartX = e.touches[0].clientX),
    { passive: true }
  );
  track.addEventListener(
    "touchend",
    (e) => {
      const delta = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(delta) > 40) {
        delta > 0 ? prev() : next();
        startAutoplay();
      }
    },
    { passive: true }
  );

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    startAutoplay();
  }
})();
