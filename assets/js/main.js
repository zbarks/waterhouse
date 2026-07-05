/* =====================================================================
   MAIN — properties register, nav, scroll reveals
   ===================================================================== */
(function () {
  "use strict";

  /* ---------- The roll of houses ---------- */
  var PROPERTIES = [
    { slug: "water-house",      name: "The Water House",     colour: "#93ccad", desc: "Thatched cottage, pink lime render, walled gardens." },
    { slug: "old-apple-store",  name: "The Old Apple Store", colour: "#988619", desc: "A working store, quietly turned into a retreat." },
    { slug: "tolerance",        name: "Tolerance",           colour: "#6ba437", desc: "A restored vessel with a maritime soul." },
    { slug: "russell-court",    name: "Russell Court",       colour: "#6e4261", desc: "Grand rooms beneath a vaulted timber roof." },
    { slug: "lofts",            name: "Lofts on the Park",   colour: "#f08371", desc: "Light-filled loft living above the park." },
    { slug: "house-in-hastings",name: "The House in Hastings",colour:"#196d8d", desc: "A characterful townhouse by the sea." },
    { slug: "georgian-russell", name: "Georgian Russell",    colour: "#2c9c7f", desc: "Georgian lines, bold colour, deep character." },
    { slug: "carrington-house", name: "Carrington House",    colour: "#b0deed", desc: "Mid-century glamour, framed in green." },
    { slug: "armswater",        name: "Armswater Cottages",  colour: "#e0893c", desc: "A cluster of cottages among the greenery." }
  ];

  var grid = document.getElementById("registerGrid");
  if (grid) {
    var html = "";
    PROPERTIES.forEach(function (p, i) {
      html +=
        '<li class="crest reveal" style="--crest:' + p.colour + '">' +
          '<span class="crest__index">' + String(i + 1).padStart(2, "0") + '</span>' +
          '<div class="crest__badge"><img src="assets/logos/' + p.slug + '.png" alt="' + p.name + ' crest" loading="lazy" /></div>' +
          '<h3 class="crest__name">' + p.name + '</h3>' +
          '<p class="crest__desc">' + p.desc + '</p>' +
        '</li>';
    });
    grid.innerHTML = html;
  }

  /* ---------- mobile nav ---------- */
  var toggle = document.getElementById("menuToggle");
  var nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- header on scroll ---------- */
  var header = document.getElementById("header");
  function headerState() {
    if (header) header.classList.toggle("is-scrolled", window.pageYOffset > 40);
  }
  headerState();
  window.addEventListener("scroll", headerState, { passive: true });

  /* ---------- scroll reveals ---------- */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var reveals = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
    /* re-observe crest reveals injected above */
    document.querySelectorAll("#registerGrid .reveal").forEach(function (el) { io.observe(el); });
  }
})();
