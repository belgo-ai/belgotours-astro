// B11-BOOKING-CRO — nombre operativo corto para la UI de reserva (panel, resumen, asistente,
// confirmación). SÓLO copia de presentación: no cambia slugs, entidades, title, meta ni H1 de las
// landings (que siguen siendo las dueñas de la intención de búsqueda).
const BOOKING_NAMES: Record<string, string> = {
  "es:free-tour-bruselas": "Free Tour de Bruselas en español",
  "en:free-tour-brussels": "Free Walking Tour of Brussels in English",
  "it:free-tour-bruxelles": "Free Tour di Bruxelles in italiano",
  "es:free-tour-cerveza-bruselas": "Free Tour de la Cerveza en español",
  "en:free-tour-beer-brussels": "Free Beer Tour in English",
  "it:free-tour-birra-bruxelles": "Free Tour della Birra in italiano",
  "es:free-tour-brujas": "Free Tour de Brujas en español",
  "es:tour-chocolate-cerveza-bruselas": "Tour de Chocolate y Cerveza en español",
  "es:tour-privado-bruselas": "Tour privado en Bruselas",
  "en:private-tour-brussels": "Private tour in Brussels",
  "it:tour-privato-bruxelles": "Tour privato a Bruxelles",
  "fr:tour-prive-bruxelles": "Visite privée de Bruxelles",
  "es:tour-privado-brujas": "Tour privado en Brujas",
};
export const bookingName = (lang: string, slug: string | undefined, fallbackTitle?: string): string =>
  BOOKING_NAMES[`${lang}:${slug ?? ""}`] ?? String(fallbackTitle || "").split(" – ")[0].trim();
