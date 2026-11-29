/*
 * Web Designer kit helper. ~2 kB, no dependencies, and the page works without it.
 *
 * What it does:
 *   1. marks <html data-js> so CSS can distinguish "no JS" from "JS running";
 *   2. reveals .reveal elements on first intersection — and immediately, with no
 *      motion, when the user prefers reduced motion or the browser lacks
 *      IntersectionObserver;
 *   3. sets --vh (mobile browser chrome makes 100vh a lie);
 *   4. marks the current page in the nav from location.pathname.
 *
 * What it deliberately does not do: no smooth-scroll hijacking, no scroll
 * listeners on the main thread, no third-party analytics, no font loading
 * tricks. A mockup that needs those is making a different argument.
 */
(function () {
  var root = document.documentElement;
  root.setAttribute("data-js", "");

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --vh: 1% of the real viewport height */
  function vh() {
    root.style.setProperty("--vh", window.innerHeight * 0.01 + "px");
  }
  vh();
  window.addEventListener("resize", vh, { passive: true });

  /* current page in the nav */
  var here = location.pathname.replace(/\/index\.html?$/, "/");
  document.querySelectorAll(".nav a[href]").forEach(function (a) {
    var href = a.getAttribute("href").replace(/\/index\.html?$/, "/");
    if (href === here) a.setAttribute("aria-current", "page");
  });

  /* reveal */
  var items = document.querySelectorAll(".reveal");
  if (!items.length) return;
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.15 }
    );
    items.forEach(function (el) { io.observe(el); });
  }

})();
