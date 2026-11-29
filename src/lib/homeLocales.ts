// B11 T-1 — clúster internacional de las Homes (fuente única).
//
// Regla permanente: la raíz `/` es un selector de idioma neutro (200,
// autocanónico, `hreflang="x-default"`). NUNCA redirige automáticamente
// por Accept-Language, GeoIP ni cookies: Google recomienda evitar
// redirecciones automáticas entre versiones de idioma y Googlebot rastrea
// sin Accept-Language (ver reports/B11-SEO-GEO/T1-ROOT-INTERNATIONAL-SEO.md).
//
// Sólo Homes con contenido real en ese idioma. `pt` se incluye porque
// /pt/ es una Home portuguesa real y mantenida (no existe ningún tour en
// portugués: CONTENT_LANGUAGE != TOUR_LANGUAGE).
export const HOME_LANGS = ["es", "en", "it", "fr", "pt"] as const;
export type HomeLang = (typeof HOME_LANGS)[number];

export const SITE = "https://belgotours.com";
export const ROOT_URL = `${SITE}/`;
export const homeUrl = (lang: HomeLang) => `${SITE}/${lang}/`;

// Nombre de cada idioma en su propio idioma (no banderas: idioma ≠ nacionalidad).
export const HOME_LANG_LABELS: Record<HomeLang, string> = {
  es: "Español",
  en: "English",
  it: "Italiano",
  fr: "Français",
  pt: "Português",
};
