/*
 * main.js — language switching, mobile menu, scroll animations and contact form.
 * Text comes from i18n.js (window.I18N). No external libraries.
 */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");

  var LANGS = ["kk", "ru", "en"];
  var DEFAULT_LANG = "en";
  var STORAGE_KEY = "site-lang";
  var dict = window.I18N || {};

  /* ---------- helpers ---------- */

  // Read "a.b.c" from an object, return undefined if missing.
  function lookup(obj, path) {
    return path.split(".").reduce(function (o, k) {
      return o && o[k] !== undefined ? o[k] : undefined;
    }, obj);
  }

  // Translate a key; fall back to English; replace {name}.
  function t(lang, key) {
    var value = lookup(dict[lang], key);
    if (value === undefined) value = lookup(dict[DEFAULT_LANG], key);
    if (typeof value !== "string") return "";
    var name = lookup(dict[lang], "person.name") || "";
    return value.replace(/\{name\}/g, name);
  }

  // localStorage can throw (private mode, blocked storage) — never let it break the page.
  function saveLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
  }
  function loadLang() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  // Priority: ?lang= in URL  >  saved choice  >  browser language  >  English
  function detectLang() {
    var fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (LANGS.indexOf(fromUrl) !== -1) return fromUrl;
    var saved = loadLang();
    if (LANGS.indexOf(saved) !== -1) return saved;
    var nav = (navigator.language || "").slice(0, 2).toLowerCase();
    if (nav === "kk" || nav === "ru") return nav;
    return DEFAULT_LANG;
  }

  /* ---------- apply language ---------- */

  function applyLang(lang) {
    var html = document.documentElement;
    html.lang = lang;

    // Text content
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var text = t(lang, el.getAttribute("data-i18n"));
      if (text) el.textContent = text;
    });

    // Attributes, format: data-i18n-attr="placeholder:contact.name;aria-label:nav.menu"
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        if (parts.length === 2) {
          var text = t(lang, parts[1].trim());
          if (text) el.setAttribute(parts[0].trim(), text);
        }
      });
    });

    // Page title and meta description
    var page = document.body.getAttribute("data-page") || "home";
    var title = t(lang, "meta." + page + ".title");
    var desc = t(lang, "meta." + page + ".desc");
    if (title) document.title = title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta && desc) meta.setAttribute("content", desc);

    // Language buttons state
    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === lang;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    // Keep the language in internal links so shared links open in the same language
    document.querySelectorAll("a[data-internal]").forEach(function (a) {
      var base = a.getAttribute("href").split("?")[0].split("#")[0];
      var hash = a.getAttribute("href").indexOf("#") !== -1 ? "#" + a.getAttribute("href").split("#")[1] : "";
      a.setAttribute("href", base + "?lang=" + lang + hash);
    });

    // Update the address bar without reloading
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url.toString());
    } catch (e) { /* ignore on file:// in old browsers */ }

    saveLang(lang);
    currentLang = lang;
  }

  var currentLang = detectLang();

  /* ---------- mobile menu ---------- */

  function setupMenu() {
    var toggle = document.querySelector(".menu-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", open ? "false" : "true");
      nav.classList.toggle("is-open", !open);
    });
    // Close with Escape
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* ---------- reveal on scroll (respects reduced motion) ---------- */

  function setupReveal() {
    var items = document.querySelectorAll(".reveal");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- contact form ---------- */

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function validate(form) {
    var errors = {};
    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var message = form.elements.message.value.trim();
    if (name.length < 2 || name.length > 60) errors.name = "contact.errName";
    if (!EMAIL_RE.test(email) || email.length > 120) errors.email = "contact.errEmail";
    if (message.length < 10 || message.length > 1000) errors.message = "contact.errMessage";
    return errors;
  }

  function showErrors(form, errors) {
    ["name", "email", "message"].forEach(function (field) {
      var input = form.elements[field];
      var box = document.getElementById("err-" + field);
      if (errors[field]) {
        input.setAttribute("aria-invalid", "true");
        box.setAttribute("data-i18n", errors[field]);
        box.textContent = t(currentLang, errors[field]);
      } else {
        input.removeAttribute("aria-invalid");
        box.removeAttribute("data-i18n");
        box.textContent = "";
      }
    });
  }

  function setStatus(key, kind) {
    var status = document.getElementById("form-status");
    status.className = "form-status " + (kind || "");
    if (key) {
      status.setAttribute("data-i18n", key);
      status.textContent = t(currentLang, key);
    } else {
      status.removeAttribute("data-i18n");
      status.textContent = "";
    }
  }

  function setupForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    // Result after a no-JavaScript submit (contact.php redirects back with ?status=)
    var status = new URLSearchParams(window.location.search).get("status");
    var map = { sent: ["contact.success", "ok"], invalid: ["contact.errMessage", "bad"], wait: ["contact.tooMany", "bad"], error: ["contact.error", "bad"] };
    if (map[status]) setStatus(map[status][0], map[status][1]);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var errors = validate(form);
      showErrors(form, errors);
      if (Object.keys(errors).length) {
        form.querySelector('[aria-invalid="true"]').focus();
        setStatus(null);
        return;
      }

      var button = form.querySelector('button[type="submit"]');
      button.disabled = true;
      setStatus("contact.sending", "");

      var body = new FormData(form);
      body.append("lang", currentLang);
      body.append("ajax", "1");

      fetch(form.getAttribute("action"), { method: "POST", body: body, credentials: "same-origin" })
        .then(function (res) { return res.json().catch(function () { return { ok: false, code: "error" }; }); })
        .then(function (data) {
          if (data.ok) {
            form.reset();
            setStatus("contact.success", "ok");
          } else if (data.code === "wait") {
            setStatus("contact.tooMany", "bad");
          } else if (data.code === "invalid" && data.fields) {
            var errs = {};
            data.fields.forEach(function (f) {
              errs[f] = { name: "contact.errName", email: "contact.errEmail", message: "contact.errMessage" }[f];
            });
            showErrors(form, errs);
            setStatus(null);
          } else {
            setStatus("contact.error", "bad");
          }
        })
        .catch(function () { setStatus("contact.error", "bad"); }) // network error or PHP not available
        .then(function () { button.disabled = false; });
    });
  }

  /* ---------- start ---------- */

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.addEventListener("click", function () { applyLang(btn.getAttribute("data-lang")); });
    });
    applyLang(currentLang);
    setupMenu();
    setupReveal();
    setupForm();
  });
})();
