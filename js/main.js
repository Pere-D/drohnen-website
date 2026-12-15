/* Drohnen-Website · Logik. Inhalte bitte in js/config.js ändern. */
(function () {
  "use strict";
  var C = window.SITE_CONFIG || {};

  var KATEGORIEN = {
    geschaefte: "Geschäfte",
    immobilien: "Immobilien",
    gewerbe: "Unternehmen",
    events: "Events",
    landschaft: "Landschaft"
  };

  /* ---------- Texte aus der Konfiguration einsetzen ---------- */
  document.querySelectorAll("[data-cfg]").forEach(function (el) {
    var v = C[el.getAttribute("data-cfg")];
    if (v) el.textContent = v;
  });
  if (C.firmenname && C.firmenname !== "Firmenname") {
    document.title = C.firmenname + " · Drohnenvideos für Geschäfte, Unternehmen & Events";
  }
  // Grosser Schriftzug im Footer: Grösse an die Breite anpassen
  var word = document.querySelector(".footer__word");
  function fitWord() {
    if (!word) return;
    word.style.fontSize = "100px";
    var ratio = word.clientWidth / word.scrollWidth;
    word.style.fontSize = Math.min(100 * ratio * 0.98, 320) + "px";
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitWord);
  fitWord();
  window.addEventListener("resize", fitWord);

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Kontakt-Links ---------- */
  var tel = (C.telefonInternational || "").replace(/\D/g, "");
  var links = {
    tel: tel ? "tel:+" + tel : "#kontakt",
    whatsapp: tel ? "https://wa.me/" + tel + "?text=" + encodeURIComponent(C.whatsappText || "") : "#kontakt",
    mail: C.email ? "mailto:" + C.email : "#kontakt"
  };
  document.querySelectorAll("[data-link]").forEach(function (el) {
    el.setAttribute("href", links[el.getAttribute("data-link")]);
  });

  var socials = document.getElementById("socials");
  [["instagram", "Instagram"], ["youtube", "YouTube"], ["tiktok", "TikTok"]].forEach(function (s) {
    if (C[s[0]]) {
      var a = document.createElement("a");
      a.href = C[s[0]]; a.target = "_blank"; a.rel = "noopener"; a.textContent = s[1];
      socials.appendChild(a);
    }
  });

  /* ---------- Video-Hilfen ---------- */
  // Wenn eine 720p-Datei nicht lädt, automatisch die 360p-Variante versuchen.
  function withFallback(video, src) {
    video.src = src;
    video.addEventListener("error", function onErr() {
      if (/-720\.mp4/.test(video.src)) {
        video.src = video.src.replace("-720.mp4", "-360.mp4");
      } else {
        video.removeEventListener("error", onErr);
      }
    });
  }

  var hero = document.getElementById("hero-video");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (hero && C.heroVideo && C.heroVideo.length) {
    // Auf Handys (Hochformat) ein eigenes Video zeigen
    var mobil = window.matchMedia("(max-aspect-ratio: 4/5)").matches && C.heroVideoMobil && C.heroVideoMobil.length;
    var quellen = mobil ? C.heroVideoMobil : C.heroVideo;
    var poster = mobil ? (C.heroPosterMobil || C.heroPoster) : C.heroPoster;
    if (mobil && C.heroAusschnittMobil) hero.style.objectPosition = C.heroAusschnittMobil;
    quellen.forEach(function (src) {
      var s = document.createElement("source");
      s.src = src; s.type = "video/mp4";
      hero.appendChild(s);
    });
    if (poster) hero.poster = poster;
    var tempo = C.heroTempo || 1;
    var setTempo = function () { hero.playbackRate = tempo; };
    hero.addEventListener("loadedmetadata", setTempo);
    hero.addEventListener("play", setTempo);
    if (reduceMotion) hero.removeAttribute("autoplay");
    hero.load();
  }

  /* ---------- Sucher-Einblendungen ---------- */
  var osdTime = document.getElementById("osd-time");
  var osdAlt = document.getElementById("osd-alt");
  if (osdTime && hero) {
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };
    setInterval(function () {
      var t = Math.floor(hero.currentTime || 0);
      osdTime.textContent = "00:" + pad(Math.floor(t / 60)) + ":" + pad(t % 60);
    }, 500);
  }
  if (osdAlt) {
    // Die Höhe sinkt beim Scrollen, als würde die Drohne landen
    window.addEventListener("scroll", function () {
      var h = Math.max(0, 120 - window.scrollY / 8);
      osdAlt.textContent = h.toFixed(0);
    }, { passive: true });
  }

  var about = document.getElementById("about-video");
  if (about) {
    var aboutSrc = C.ueberMichVideo || "videos/pilot.mp4";
    withFallback(about, aboutSrc);
  }

  /* ---------- Portfolio ---------- */
  var gallery = document.getElementById("gallery");
  var items = C.portfolio || [];

  items.forEach(function (item, i) {
    var tile = document.createElement("button");
    tile.type = "button";
    tile.className = "tile reveal" + (item.gross ? " is-big" : "") + (item.hochformat ? " is-tall" : "");
    tile.dataset.kategorie = item.kategorie || "";
    tile.setAttribute("aria-label", "Video abspielen: " + item.titel);

    var frame = document.createElement("span");
    frame.className = "tile__frame";
    tile.appendChild(frame);

    if (item.youtube) {
      var img = document.createElement("img");
      img.src = "https://i.ytimg.com/vi/" + item.youtube + "/hqdefault.jpg";
      img.alt = ""; img.loading = "lazy";
      frame.appendChild(img);
    } else if (item.video) {
      var v = document.createElement("video");
      v.muted = true; v.loop = true; v.playsInline = true; v.preload = "metadata";
      if (item.vorschaubild) v.poster = item.vorschaubild;
      withFallback(v, item.video + "#t=1");
      frame.appendChild(v);
      // Vorschau läuft beim Darüberfahren mit der Maus
      tile.addEventListener("mouseenter", function () { v.play().catch(function () {}); });
      tile.addEventListener("mouseleave", function () { v.pause(); });
    }

    var rec = document.createElement("span");
    rec.className = "tile__rec";
    rec.textContent = "PLAY";
    frame.appendChild(rec);

    if (item.platzhalter) {
      var badge = document.createElement("span");
      badge.className = "tile__badge";
      badge.textContent = "Beispiel";
      frame.appendChild(badge);
    }

    var cap = document.createElement("span");
    cap.className = "tile__cap";
    var t = document.createElement("span"); t.className = "tile__title"; t.textContent = item.titel || "";
    var c = document.createElement("span"); c.className = "tile__cat"; c.textContent = KATEGORIEN[item.kategorie] || item.kategorie || "";
    cap.appendChild(t); cap.appendChild(c);
    tile.appendChild(cap);

    tile.addEventListener("click", function () { openLightbox(item); });
    gallery.appendChild(tile);
  });

  // Filter
  var empty = document.getElementById("gallery-empty");
  document.querySelectorAll(".filter").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.dataset.filter, shown = 0;
      document.querySelectorAll(".filter").forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-selected", b === btn ? "true" : "false");
      });
      gallery.querySelectorAll(".tile").forEach(function (t) {
        var match = f === "alle" || t.dataset.kategorie === f;
        t.classList.toggle("is-hidden", !match);
        if (match) { shown++; t.classList.add("is-visible"); }
      });
      empty.hidden = shown > 0;
    });
  });

  /* ---------- Lightbox ---------- */
  var lb = document.getElementById("lightbox");
  var stage = document.getElementById("lightbox-stage");
  var lastFocus = null;

  function openLightbox(item) {
    lastFocus = document.activeElement;
    stage.innerHTML = "";
    if (item.youtube) {
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + item.youtube + "?autoplay=1&rel=0";
      f.allow = "autoplay; encrypted-media; fullscreen";
      f.allowFullscreen = true;
      f.title = item.titel || "Video";
      stage.appendChild(f);
    } else {
      var v = document.createElement("video");
      v.controls = true; v.autoplay = true; v.playsInline = true;
      withFallback(v, item.video);
      stage.appendChild(v);
    }
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    lb.querySelector(".lightbox__close").focus();
  }
  function closeLightbox() {
    lb.hidden = true;
    stage.innerHTML = "";
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  lb.addEventListener("click", function (e) {
    if (e.target === lb || e.target.classList.contains("lightbox__close")) closeLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !lb.hidden) closeLightbox();
  });

  /* ---------- Navigation ---------- */
  var nav = document.getElementById("nav");
  var toggle = nav.querySelector(".nav__toggle");
  function onScroll() { nav.classList.toggle("is-scrolled", window.scrollY > window.innerHeight - 80); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "Schliessen" : "Menü";
  });
  nav.querySelectorAll(".nav__menu a").forEach(function (a) {
    a.addEventListener("click", function () {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "Menü";
    });
  });

  /* ---------- Einblend-Animation ---------- */
  document.querySelectorAll(".index__row, .route__stops li, .facts li, .faq details, .intro__text, .head h2").forEach(function (el) {
    el.classList.add("reveal");
  });
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }
  if (about && !reduceMotion) about.play().catch(function () {});

  /* ---------- Kontaktformular (FormSubmit.co) ---------- */
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");

  function setStatus(msg, type) {
    status.textContent = msg;
    status.className = "form__status" + (type ? " is-" + type : "");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Pflichtfelder prüfen
    var ok = true;
    form.querySelectorAll("[required]").forEach(function (input) {
      var wrap = input.closest(".field, .consent");
      var valid = input.type === "checkbox" ? input.checked : input.checkValidity() && input.value.trim() !== "";
      if (wrap) wrap.classList.toggle("is-invalid", !valid);
      if (!valid) ok = false;
    });
    if (!ok) {
      setStatus("Bitte füllen Sie die markierten Felder aus.", "error");
      return;
    }
    if (form._honey.value) return; // Spam-Bot

    var empfaenger = C.formularEmpfaenger || C.email;
    var data = new FormData(form);
    var payload = {};
    data.forEach(function (val, key) { payload[key] = val; });
    payload._subject = "Neue Anfrage über die Website: " + (payload.projekt || "");
    payload._template = "table";
    payload._captcha = "false";
    delete payload.datenschutz;

    var btn = form.querySelector("button[type=submit]");
    btn.disabled = true;
    setStatus("Wird gesendet …");

    fetch("https://formsubmit.co/ajax/" + encodeURIComponent(empfaenger), {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload)
    })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, body: j }; }); })
      .then(function (res) {
        if (res.ok && String(res.body.success) === "true") {
          form.reset();
          setStatus("Danke! Ihre Anfrage ist angekommen. Ich melde mich so schnell wie möglich.", "success");
        } else {
          throw new Error(res.body && res.body.message);
        }
      })
      .catch(function () {
        setStatus("Das hat leider nicht geklappt. Bitte schreiben Sie direkt per E-Mail oder WhatsApp.", "error");
      })
      .finally(function () { btn.disabled = false; });
  });

  form.querySelectorAll("input, textarea").forEach(function (input) {
    input.addEventListener("input", function () {
      var wrap = input.closest(".field, .consent");
      if (wrap) wrap.classList.remove("is-invalid");
    });
  });
})();
