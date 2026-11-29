// B11 — teléfonos por función (propietario: PUBLIC_SUPPORT_PLUS_PRIVATE_SALES). Sin nombres de personas.
// Asistencia general al turista (WhatsApp público, ayuda operativa, Brujas sin fechas…).
export const GENERAL_SUPPORT_WHATSAPP = "32489829468";
// Solicitudes y presupuestos de tours privados.
export const PRIVATE_SALES_WHATSAPP = "32456139612";
export const waLink = (phone: string, text?: string) =>
  `https://wa.me/${phone}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
