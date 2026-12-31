/*
  إعدادات الموقع
  ---------------
  - لو supabaseUrl و supabaseAnonKey فاضيين: الموقع شغال "وضع تجريبي".
    لوحة التحكم بتحفظ التعديلات على نفس الجهاز والمتصفح بس.
  - theme: الهوية الجاهزة (gold, navy, emerald, rose).
  - customTheme: لعميل حقيقي، حط ألوان اللوجو هنا وهي تغلب على theme.
    مثال: { accent:"#C8102E", accentInk:"#A10D25", ink:"#111827", dark:"#0B1220" }
  - showThemePicker: زرار "جرّب ألوان علامتك" — للنماذج بس، خليه false لعميل حقيقي.
*/
window.SITE_CONFIG = {
  supabaseUrl: "",
  supabaseAnonKey: "",
  showDemoBanner: true,
  theme: "gold",
  customTheme: null,
  showThemePicker: true
};
