/* هويات الألوان. كل مفتاح بيتحول لمتغير CSS: accentInk => --accent-ink */
(function () {
  const THEMES = {
    gold: {
      name: { ar: "عاجي وذهبي", en: "Ivory & Gold" },
      bg: "#F6F1E9", bg2: "#ECE4D6", card: "#FFFDF9", ink: "#17140F", muted: "#756D5E",
      line: "rgba(23,20,15,.12)", accent: "#B08A4E", accentInk: "#85652F", onAccent: "#17140F",
      dark: "#14110D", dark2: "#1F1A14", onDark: "#F3ECE0", mutedDark: "#A79C8A", lineDark: "rgba(243,236,224,.12)"
    },
    navy: {
      name: { ar: "كحلي ومرجاني", en: "Navy & Coral" },
      bg: "#F2F5FA", bg2: "#E2E8F2", card: "#FFFFFF", ink: "#0D1A30", muted: "#5B687D",
      line: "rgba(13,26,48,.12)", accent: "#EC6440", accentInk: "#C0452A", onAccent: "#FFFFFF",
      dark: "#0A1528", dark2: "#13213A", onDark: "#EEF2F8", mutedDark: "#93A0B6", lineDark: "rgba(238,242,248,.12)"
    },
    emerald: {
      name: { ar: "زمردي وكريمي", en: "Emerald & Cream" },
      bg: "#F3F1E8", bg2: "#E4E1D3", card: "#FCFBF6", ink: "#0F231C", muted: "#5D6A62",
      line: "rgba(15,35,28,.12)", accent: "#3FA27B", accentInk: "#1F6E50", onAccent: "#0B1D17",
      dark: "#0B1D17", dark2: "#132A22", onDark: "#EEF0E6", mutedDark: "#93A69B", lineDark: "rgba(238,240,230,.12)"
    },
    rose: {
      name: { ar: "وردي وبرقوقي", en: "Blush & Plum" },
      bg: "#FAF3F1", bg2: "#F1E2DE", card: "#FFFCFB", ink: "#2A1520", muted: "#7E6870",
      line: "rgba(42,21,32,.12)", accent: "#C4577F", accentInk: "#963456", onAccent: "#FFFFFF",
      dark: "#210F19", dark2: "#311926", onDark: "#F8ECEF", mutedDark: "#B399A3", lineDark: "rgba(248,236,239,.12)"
    }
  };
  const CFG = window.SITE_CONFIG || {};
  if (CFG.customTheme) THEMES.custom = Object.assign({}, THEMES[CFG.theme] || THEMES.gold, CFG.customTheme, { name: { ar: "هويتك", en: "Your brand" } });

  function apply(key) {
    const t = THEMES[key] || THEMES.gold;
    const s = document.documentElement.style;
    for (const k in t) if (k !== "name") s.setProperty("--" + k.replace(/[A-Z]/g, m => "-" + m.toLowerCase()), t[k]);
    document.documentElement.dataset.theme = key;
    window.SiteTheme && (window.SiteTheme.current = key);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = t.dark;
  }
  const q = new URLSearchParams(location.search).get("theme");
  const initial = THEMES[q] ? q : (THEMES.custom ? "custom" : (THEMES[CFG.theme] ? CFG.theme : "gold"));
  window.SiteTheme = { THEMES, apply, current: initial };
  apply(initial);
})();
