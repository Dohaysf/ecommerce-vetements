// Transforme un numéro saisi par une cliente en numéro utilisable dans un lien WhatsApp
export function toWhatsAppNumber(phone: string, defaultCountryCode = "212") {
  const trimmed = phone.trim();
  const digits = trimmed.replace(/\D/g, "");

  if (trimmed.startsWith("+")) return digits;
  if (digits.startsWith("00")) return digits.slice(2);
  if (digits.startsWith("0")) return defaultCountryCode + digits.slice(1);
  if (digits.length === 9) return defaultCountryCode + digits; // ex. 612345678
  return digits;
}

export function whatsappLink(phone: string, message?: string) {
  const number = toWhatsAppNumber(phone);
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${number}${text}`;
}