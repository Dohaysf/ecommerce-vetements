// Devise affichée pour les montants. Mets "MAD" pour des prix en dirhams.
export const CURRENCY = "EUR";

const formatter = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: CURRENCY,
});

export function formatPrice(value: unknown) {
  return formatter.format(Number(value));
}