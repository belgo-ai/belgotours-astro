// B11-BRAND-ENTITY-DEFENSE — páginas About (ENTITY / TRUST OWNER) por idioma de contenido.
// Cada idioma tiene su propio slug y su propia presentación de búsqueda (no es una traducción).
// Fuente única para el hreflang (Layout), el pie y los enlaces de entidad desde las fichas.
export const ABOUT_PATHS = {
  es: "/es/sobre-belgotours",
  en: "/en/about-belgotours",
  it: "/it/chi-siamo-belgotours",
  fr: "/fr/a-propos-belgotours",
  pt: "/pt/sobre-a-belgotours",
} as const;
export type AboutLang = keyof typeof ABOUT_PATHS;
export const ABOUT_LANGS = Object.keys(ABOUT_PATHS) as AboutLang[];
export const aboutPath = (lang: string): string | null =>
  (ABOUT_PATHS as Record<string, string>)[lang] ?? null;
export const isAboutPath = (pathname: string): AboutLang | null => {
  const clean = pathname.replace(/\/$/, "");
  return (ABOUT_LANGS.find((l) => ABOUT_PATHS[l] === clean) as AboutLang | undefined) ?? null;
};
// Marca canónica (un dominio = un nombre de sitio).
export const SITE_NAME = "BelgoTours";
export const SITE_ALTERNATE_NAME = "Belgo Tours";
