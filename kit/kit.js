/*
  Nafiza Web sample kit
  - Themes: every key becomes a CSS variable (accentInk -> --accent-ink). ?theme=key to preview.
    SITE_CONFIG.customTheme overrides colours for a real client (from their logo).
  - Language: ar / en, ?lang=en, remembered per site.
  - Markup hooks:
      data-i18n="key"          text from the dictionary
      data-i18n-ph="key"       placeholder
      data-words="key"         words light up while scrolling; wrap accent words in *stars*
      data-count="1500"        counts up (data-suffix, data-dec)
      data-par="10"            parallax amount (yPercent)
      .rv                      fades up when it enters
      .js-wa                   WhatsApp link (phone + hello message)
      form[data-wa]            sends its fields as a WhatsApp message
      [data-img="images/x.jpg"] uses the photo as background if it exists, adds .has-img
*/
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const fmt = n => Number(n).toLocaleString("en-US");
  const html = document.documentElement;

  function create(o) {
    const CFG = window.SITE_CONFIG || {};
    const themes = o.themes;
    const first = Object.keys(themes)[0];
    if (CFG.customTheme) themes.custom = Object.assign({}, themes[CFG.theme] || themes[first], CFG.customTheme, { name: { ar: "هويتك", en: "Your brand" } });
    const qs = new URLSearchParams(location.search);
    let current = themes[qs.get("theme")] ? qs.get("theme") : (themes.custom ? "custom" : (themes[CFG.theme] ? CFG.theme : first));

    function applyTheme(key) {
      const th = themes[key] || themes[first];
      for (const k in th) if (k !== "name") html.style.setProperty("--" + k.replace(/[A-Z]/g, m => "-" + m.toLowerCase()), th[k]);
      html.dataset.theme = key; current = key;
      const meta = $('meta[name="theme-color"]'); if (meta) meta.content = th.dark || th.bg;
      o.onTheme && o.onTheme(key);
    }
    applyTheme(current);

    let lang = qs.get("lang") || localStorage.getItem(o.id + "_lang") || "ar";
    if (!o.i18n[lang]) lang = "ar";
    const t = (k, v) => { let s = o.i18n[lang][k] ?? o.i18n.ar[k] ?? k; if (v) for (const x in v) s = s.split(`{${x}}`).join(v[x]); return s; };
    const L = x => (x && typeof x === "object" && !Array.isArray(x)) ? (x[lang] ?? x.ar ?? "") : (x ?? "");
    const MOTION = html.classList.contains("motion") && !!window.gsap && !!window.ScrollTrigger;
    if (!MOTION) html.classList.remove("motion");
    const phone = CFG.phone || o.phone || "201000000000";

    const ctx = { $, $$, el, fmt, t, L, MOTION, phone, get lang() { return lang; }, get rtl() { return lang === "ar"; }, applyTheme, get theme() { return current; }, render: () => render() };

    function words(e) {
      const txt = t(e.dataset.words); e.textContent = "";
      txt.split(" ").forEach((w, i, a) => {
        const acc = /^\*.*\*[.,،!؟]?$/.test(w);
        const s = el("span", "w" + (acc ? " ac" : ""), w.replace(/\*/g, ""));
        e.appendChild(s); if (i < a.length - 1) e.appendChild(document.createTextNode(" "));
      });
    }
    function countText(e, p) {
      const to = Number(e.dataset.count) || 0, dec = Number(e.dataset.dec || 0);
      const v = to * p;
      return (dec ? v.toFixed(dec) : fmt(Math.round(v))) + (p === 1 ? (e.dataset.suffix || "") : "");
    }

    function render() {
      html.lang = lang; html.dir = lang === "ar" ? "rtl" : "ltr";
      document.title = t("title");
      $$("[data-i18n]").forEach(e => e.textContent = t(e.dataset.i18n));
      $$("[data-i18n-ph]").forEach(e => e.placeholder = t(e.dataset.i18nPh));
      $$("[data-words]").forEach(words);
      const db = $("#demoBar"); if (db) db.hidden = CFG.showDemoBanner === false;
      const waText = encodeURIComponent(t("waHello"));
      $$(".js-wa").forEach(a => { a.href = `https://wa.me/${phone}?text=${waText}`; a.target = "_blank"; a.rel = "noopener"; });
      o.onRender && o.onRender(ctx);
      $$("[data-count]").forEach(e => e.textContent = countText(e, MOTION ? 0 : 1));
      buildPicker();
      setupMotion();
    }

    function buildPicker() {
      const pk = $("#picker"); if (!pk) return;
      pk.hidden = CFG.showThemePicker === false;
      if (pk.hidden) return;
      pk.querySelectorAll("button").forEach(b => b.remove());
      Object.keys(themes).forEach(k => {
        const b = el("button"); b.type = "button";
        b.style.background = `linear-gradient(135deg, ${themes[k].swatchA || themes[k].dark} 50%, ${themes[k].accent} 50%)`;
        b.title = L(themes[k].name); b.setAttribute("aria-label", L(themes[k].name));
        b.setAttribute("aria-pressed", current === k);
        b.onclick = () => {
          const go = () => { applyTheme(k); pk.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); };
          if (MOTION) gsap.timeline().to("#flash", { opacity: .9, duration: .22, ease: "power2.in" }).add(go).to("#flash", { opacity: 0, duration: .5, ease: "power2.out" });
          else go();
        };
        pk.appendChild(b);
      });
    }

    let lenis = null, mm = null;
    function setupMotion() {
      if (!MOTION) return;
      gsap.registerPlugin(ScrollTrigger);
      if (!lenis && window.Lenis) {
        lenis = new Lenis({ lerp: .1, smoothWheel: true });
        window.__lenis = lenis;
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(time => lenis.raf(time * 1000));
        gsap.ticker.lagSmoothing(0);
      }
      if (mm) mm.revert();
      mm = gsap.matchMedia();
      mm.add({ desk: "(min-width: 1001px)", mob: "(max-width: 1000px)" }, mc => {
        const c = mc.conditions;
        ScrollTrigger.batch(".rv", { start: "top 90%", onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: .9, stagger: .1, ease: "power3.out", overwrite: true }) });
        $$("[data-words]").forEach(e => gsap.fromTo($$(".w", e), { opacity: .14 }, { opacity: 1, stagger: .1, ease: "none", scrollTrigger: { trigger: e, start: "top 80%", end: "bottom 50%", scrub: true } }));
        $$("[data-count]").forEach(e => {
          const p = { v: 0 };
          gsap.to(p, { v: 1, duration: 1.8, ease: "power3.out", scrollTrigger: { trigger: e, start: "top 88%", once: true }, onUpdate: () => e.textContent = countText(e, p.v) });
        });
        $$("[data-par]").forEach(e => { const a = Number(e.dataset.par) || 8; gsap.fromTo(e, { yPercent: -a }, { yPercent: a, ease: "none", scrollTrigger: { trigger: e.parentElement, start: "top bottom", end: "bottom top", scrub: true } }); });
        o.motion && o.motion(ctx, c);
      });
      ScrollTrigger.refresh();
    }

    // static wiring (once)
    const hdr = $("#hdr");
    if (hdr) { const f = () => hdr.classList.toggle("scrolled", scrollY > 30); addEventListener("scroll", f, { passive: true }); f(); }
    const mb = $("#menuBtn"), nav = $("#nav");
    if (mb && nav) { mb.onclick = () => nav.classList.toggle("open"); $$("a", nav).forEach(a => a.addEventListener("click", () => nav.classList.remove("open"))); }
    const lb = $("#langBtn");
    if (lb) lb.onclick = () => { lang = lang === "ar" ? "en" : "ar"; localStorage.setItem(o.id + "_lang", lang); render(); };
    document.addEventListener("click", e => {
      const a = e.target.closest('a[href^="#"]'); if (!a) return;
      const id = a.getAttribute("href"); if (id.length < 2) return;
      const tg = document.querySelector(id); if (!tg) return;
      e.preventDefault();
      lenis ? lenis.scrollTo(tg, { offset: -70 }) : tg.scrollIntoView({ behavior: "smooth" });
    });
    $$("[data-img]").forEach(e => { const i = new Image(); i.onload = () => { (e.querySelector(".inner") || e).style.backgroundImage = `url("${e.dataset.img}")`; e.classList.add("has-img"); }; i.src = e.dataset.img; });
    $$("form[data-wa]").forEach(f => f.addEventListener("submit", ev => {
      ev.preventDefault();
      const lines = [t("msgTitle")];
      $$("input,select,textarea", f).forEach(inp => {
        if (!inp.name) return;
        const lab = f.querySelector(`label[for="${inp.id}"]`);
        lines.push(`${lab ? lab.textContent : inp.name}: ${inp.value || "-"}`);
      });
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank");
    }));
    const yr = $("#year"); if (yr) yr.textContent = new Date().getFullYear();

    render();
    return ctx;
  }

  window.Kit = { create, $, $$, el, fmt };
})();
