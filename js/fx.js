/* Interaktive Effekte: Text-Einblendung, Scroll-Effekte, Cursor, Vorschau-Videos.
   Alles optional: ohne JavaScript oder bei "Bewegung reduzieren" bleibt die Seite normal. */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var root = document.documentElement;
  if (reduce) return;
  root.classList.add("fx");

  /* ---------- Überschriften zeilenweise von unten einblenden ---------- */
  function splitLines(el, parts) {
    el.setAttribute("aria-label", el.textContent.trim());
    el.innerHTML = parts.map(function (t, i) {
      return '<span class="line" aria-hidden="true"><span style="--i:' + i + '">' + t + "</span></span>";
    }).join("");
  }
  var h1 = document.querySelector(".hero h1");
  if (h1) {
    var parts = h1.textContent.trim().split(/(?<=\.)\s+/);
    splitLines(h1, parts);
    void h1.offsetWidth;
    setTimeout(function () { document.body.classList.add("is-loaded"); }, 80);
  }

  /* ---------- Beobachter: Klasse is-visible, sobald etwas ins Bild kommt ---------- */
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("is-visible"); seen.unobserve(en.target); }
    });
  }, { threshold: 0.2 });

  /* Grosse Titel: Inhalt in eine Hülle, die von unten aufgedeckt wird */
  document.querySelectorAll(".head h2, .pilot h2, .contact h2").forEach(function (h) {
    var wrap = document.createElement("span");
    wrap.className = "h2in";
    while (h.firstChild) wrap.appendChild(h.firstChild);
    h.appendChild(wrap);
    seen.observe(h);
  });
  var word = document.querySelector(".footer__word");
  if (word) seen.observe(word);

  /* ---------- Intro: Wörter leuchten beim Scrollen nacheinander auf ---------- */
  var intro = document.querySelector(".intro__text");
  var introWords = [];
  if (intro) {
    intro.classList.add("is-split");
    (function wrapWords(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (t) {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
            var w = document.createElement("span");
            w.className = "w"; w.textContent = t;
            frag.appendChild(w); introWords.push(w);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1) { wrapWords(n); }
      });
    })(intro);
  }

  /* ---------- Ablauf: Fluglinie zeichnet sich beim Scrollen ---------- */
  var routeMap = document.querySelector(".route__map");
  var routeLine = document.querySelector(".route__line");
  var routeStops = document.querySelectorAll(".route__stops li");

  function progressOf(el, start, end) {
    var r = el.getBoundingClientRect(), vh = window.innerHeight;
    return Math.max(0, Math.min(1, (vh * start - r.top) / (vh * (start - end))));
  }

  /* ---------- Hero: Video zoomt beim Scrollen, Text gleitet weg ---------- */
  var hero = document.querySelector(".hero");
  var heroVideo = document.querySelector(".hero__video");
  var heroContent = document.querySelector(".hero__content");

  /* ---------- Laufband: Tempo und Richtung folgen dem Scrollen ---------- */
  var track = document.querySelector(".ticker__track");
  var tickerX = 0, tickerDir = -1, lastY = window.scrollY, boost = 0;
  if (track) track.style.animation = "none";

  function loop() {
    var y = window.scrollY;
    var dy = y - lastY;
    lastY = y;
    if (dy !== 0) tickerDir = dy > 0 ? -1 : 1;
    boost += (Math.min(Math.abs(dy), 80) - boost) * 0.12;

    if (track) {
      var half = track.scrollWidth / 2;
      tickerX += tickerDir * (0.6 + boost * 0.35);
      if (tickerX <= -half) tickerX += half;
      if (tickerX > 0) tickerX -= half;
      track.style.transform = "translate3d(" + tickerX + "px,0,0)";
    }

    if (hero && y < window.innerHeight * 1.2) {
      var p = Math.min(1, y / hero.offsetHeight);
      if (heroVideo) heroVideo.style.transform = "scale(" + (1 + p * 0.12) + ")";
      if (heroContent) {
        heroContent.style.transform = "translate3d(0," + (-p * 90) + "px,0)";
        heroContent.style.opacity = String(1 - p * 1.1);
      }
    }
    if (introWords.length) {
      var lit = Math.round(progressOf(intro, 0.85, 0.3) * introWords.length);
      for (var k = 0; k < introWords.length; k++) introWords[k].classList.toggle("on", k < lit);
    }

    if (routeMap) {
      var rp = progressOf(routeMap, 0.85, 0.35);
      if (routeLine) routeLine.style.clipPath = "inset(-20px " + ((1 - rp) * 100).toFixed(2) + "% -20px 0)";
      for (var j = 0; j < routeStops.length; j++) routeStops[j].classList.toggle("is-passed", rp >= j / routeStops.length + 0.02);
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  /* ---------- Leistungen: Vorschau-Video folgt der Maus ---------- */
  var previews = ["barbershop", "firma", "hero-showreel", "pilot", "barbershop-hochformat", "see-wohnanlage"];
  var rows = document.querySelectorAll(".index__row");
  if (finePointer && rows.length) {
    var box = document.createElement("div");
    box.className = "peek";
    box.setAttribute("aria-hidden", "true");
    var pv = document.createElement("video");
    pv.muted = true; pv.loop = true; pv.playsInline = true; pv.preload = "none";
    box.appendChild(pv);
    document.body.appendChild(box);
    var bx = 0, by = 0, tx = 0, ty = 0, active = false;
    rows.forEach(function (row, i) {
      var name = previews[i % previews.length];
      row.addEventListener("mouseenter", function () {
        var src = "videos/" + name + ".mp4";
        if (pv.getAttribute("src") !== src) { pv.setAttribute("poster", "img/" + name + ".jpg"); pv.src = src; }
        box.classList.toggle("is-tall", name.indexOf("hochformat") > -1);
        pv.play().catch(function () {});
        active = true; box.classList.add("is-on");
      });
      row.addEventListener("mouseleave", function () { active = false; box.classList.remove("is-on"); pv.pause(); });
    });
    document.addEventListener("mousemove", function (e) { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function follow() {
      bx += (tx - bx) * 0.14; by += (ty - by) * 0.14;
      var tilt = Math.max(-8, Math.min(8, (tx - bx) * 0.05));
      box.style.transform = "translate3d(" + bx + "px," + by + "px,0) translate(-50%,-50%) rotate(" + tilt + "deg)";
      requestAnimationFrame(follow);
    })();
  }

  /* ---------- Eigener Cursor mit "Play" über Videos ---------- */
  if (finePointer) {
    var cur = document.createElement("div");
    cur.className = "cursor";
    cur.innerHTML = "<span>Play</span>";
    document.body.appendChild(cur);
    root.classList.add("has-cursor");
    var cx = -100, cy = -100, mx = -100, my = -100;
    document.addEventListener("mousemove", function (e) { mx = e.clientX; my = e.clientY; cur.classList.add("is-shown"); }, { passive: true });
    document.addEventListener("mouseleave", function () { cur.classList.remove("is-shown"); });
    document.addEventListener("mouseover", function (e) {
      var t = e.target;
      cur.classList.toggle("is-play", !!t.closest(".tile"));
      cur.classList.toggle("is-link", !t.closest(".tile") && !!t.closest("a, button, summary, label"));
      cur.classList.toggle("is-hidden", !!t.closest("input, textarea, .lightbox"));
    });
    (function move() {
      cx += (mx - cx) * 0.22; cy += (my - cy) * 0.22;
      cur.style.transform = "translate3d(" + cx + "px," + cy + "px,0)";
      requestAnimationFrame(move);
    })();

    /* Magnetische Buttons */
    document.querySelectorAll(".btn, .nav__cta, .chip").forEach(function (b) {
      b.addEventListener("mousemove", function (e) {
        var r = b.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.25;
        var y = (e.clientY - r.top - r.height / 2) * 0.35;
        b.style.transform = "translate(" + x + "px," + y + "px)";
      });
      b.addEventListener("mouseleave", function () { b.style.transform = ""; });
    });
  }
})();
