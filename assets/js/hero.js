/* =====================================================================
   HERO — scroll-scrubbed frame sequence
   The Water House builds itself from its grounds as you scroll in.
   Desktop + mobile frame sets, DPR-aware canvas, reduced-motion aware.
   ===================================================================== */
(function () {
  "use strict";

  var FRAME_COUNT = 152;
  var canvas   = document.getElementById("heroCanvas");
  var heroEl   = document.getElementById("hero");
  var overlay  = document.getElementById("heroOverlay");
  var cue      = document.getElementById("heroCue");
  var pre      = document.getElementById("preloader");
  var preFill  = document.getElementById("preloaderFill");
  var preLabel = document.getElementById("preloaderLabel");
  if (!canvas || !heroEl) { hidePreloader(); return; }

  var ctx = canvas.getContext("2d", { alpha: false });
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* choose a frame set: lighter one for small screens / data saver */
  var conn = navigator.connection || {};
  var useSmall = window.innerWidth <= 820 || conn.saveData === true;
  var dir = useSmall ? "assets/hero-sm/" : "assets/hero/";

  function src(i) {
    var n = String(i).padStart(4, "0");
    return dir + "frame_" + n + ".jpg";
  }

  var images = new Array(FRAME_COUNT);
  var current = -1;

  /* ---------- canvas sizing ---------- */
  function sizeCanvas() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = canvas.clientWidth, h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawCover(img) {
    if (!img || !img.complete || !img.naturalWidth) return;
    var cw = canvas.clientWidth, ch = canvas.clientHeight;
    var ir = img.naturalWidth / img.naturalHeight;
    var cr = cw / ch;
    var dw, dh, dx, dy;
    if (ir > cr) { dh = ch; dw = ch * ir; dx = (cw - dw) / 2; dy = 0; }
    else         { dw = cw; dh = cw / ir; dx = 0; dy = (ch - dh) / 2; }
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  function nearestLoaded(idx) {
    if (images[idx] && images[idx].complete && images[idx].naturalWidth) return images[idx];
    for (var d = 1; d < FRAME_COUNT; d++) {
      var lo = images[idx - d], hi = images[idx + d];
      if (lo && lo.complete && lo.naturalWidth) return lo;
      if (hi && hi.complete && hi.naturalWidth) return hi;
    }
    return null;
  }

  function renderFrame(idx) {
    idx = Math.max(0, Math.min(FRAME_COUNT - 1, idx));
    if (idx === current) return;
    current = idx;
    drawCover(nearestLoaded(idx));
  }

  /* ---------- scroll → frame + overlay ---------- */
  function smoothstep(a, b, x) {
    x = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return x * x * (3 - 2 * x);
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var range = heroEl.offsetHeight - window.innerHeight;
      var p = range > 0 ? (window.pageYOffset - heroEl.offsetTop) / range : 0;
      p = Math.max(0, Math.min(1, p));

      renderFrame(Math.round(p * (FRAME_COUNT - 1)));

      if (overlay) {
        var fade = 1 - smoothstep(0.12, 0.55, p);
        overlay.style.opacity = fade;
        overlay.style.transform = "translateY(" + (-28 * (1 - fade)) + "px)";
      }
      if (cue) cue.style.opacity = p > 0.03 ? 0 : 1;

      ticking = false;
    });
  }

  /* ---------- reduced motion: static settled house ---------- */
  function runReduced() {
    sizeCanvas();
    var img = new Image();
    img.onload = function () { drawCover(img); hidePreloader(); };
    img.onerror = hidePreloader;
    img.src = src(FRAME_COUNT); // last frame = fully settled house
    window.addEventListener("resize", function () { sizeCanvas(); drawCover(img); });
  }

  /* ---------- preload all frames, then start ---------- */
  function preload() {
    var loaded = 0, revealed = false;
    function done() {
      if (revealed) return;
      revealed = true;
      sizeCanvas();
      renderFrame(0);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", function () { sizeCanvas(); current = -1; onScroll(); });
      hidePreloader();
    }
    for (var i = 1; i <= FRAME_COUNT; i++) {
      (function (i) {
        var img = new Image();
        img.onload = img.onerror = function () {
          loaded++;
          if (preFill) preFill.style.right = (100 - (loaded / FRAME_COUNT) * 100) + "%";
          if (loaded === 1) { sizeCanvas(); renderFrame(0); } // paint first frame early
          if (loaded >= FRAME_COUNT) done();
        };
        img.src = src(i);
        images[i - 1] = img;
      })(i);
    }
    // safety: never hang the page on a slow/broken asset
    setTimeout(done, 12000);
  }

  function hidePreloader() {
    if (!pre) return;
    if (preLabel) preLabel.textContent = "Welcome";
    setTimeout(function () { pre.classList.add("is-done"); }, 200);
  }

  if (reduce) runReduced();
  else preload();
})();
