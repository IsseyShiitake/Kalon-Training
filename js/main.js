/* KALON TRAINING — interactions */
(function () {
  "use strict";

  /* ---------- Barre du haut : fond + masquage au scroll ---------- */
  var topbar = document.querySelector(".topbar");
  var nav = document.querySelector(".nav-main");
  var lastScrollY = window.scrollY;
  function onScrollTopbar() {
    var y = window.scrollY;
    if (y > 40) topbar.classList.add("scrolled");
    else topbar.classList.remove("scrolled");

    // Disparaît au scroll vers le bas, réapparaît au scroll vers le haut
    var menuOpen = nav && nav.classList.contains("open");
    if (!menuOpen && y > lastScrollY && y > 120) topbar.classList.add("hide");
    else topbar.classList.remove("hide");
    lastScrollY = y;
  }
  window.addEventListener("scroll", onScrollTopbar, { passive: true });
  onScrollTopbar();

  /* ---------- Menu mobile ---------- */
  var burger = document.querySelector(".burger");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        burger.classList.remove("open");
        document.body.style.overflow = "";
      }
    });
  }

  /* ---------- Thème clair / sombre ---------- */
  var themeBtn = document.querySelector(".theme-toggle");
  if (themeBtn) {
    function applyTheme(dark) {
      document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
      themeBtn.setAttribute("aria-pressed", dark ? "true" : "false");
      themeBtn.setAttribute("aria-label", dark ? "Désactiver le mode sombre" : "Activer le mode sombre");
      try { localStorage.setItem("kalon-theme", dark ? "dark" : "light"); } catch (e) {}
    }
    themeBtn.addEventListener("click", function () {
      applyTheme(document.documentElement.getAttribute("data-theme") !== "dark");
    });
    var savedTheme = null;
    try { savedTheme = localStorage.getItem("kalon-theme"); } catch (e) {}
    applyTheme(savedTheme === "dark");
  }

  /* ---------- Reveal au scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var ro = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            ro.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach(function (el) { ro.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Pill navigation + scroll-spy (accueil) ---------- */
  var pill = document.querySelector(".pill-nav");
  var sections = document.querySelectorAll("main section[id]");
  if (pill && sections.length && "IntersectionObserver" in window) {
    var links = pill.querySelectorAll("a");
    var heroEl = document.querySelector(".hero");

    // Affiche la pill une fois le hero dépassé
    var po = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          pill.classList.toggle("visible", !en.isIntersecting);
        });
      },
      { threshold: 0.18 }
    );
    if (heroEl) po.observe(heroEl);
    else pill.classList.add("visible");

    // Scroll-spy : section active
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var id = "#" + en.target.id;
          links.forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );
    sections.forEach(function (s) { spy.observe(s); });

    // Marque aussi la section dans la nav principale (Accueil)
  }
})();
