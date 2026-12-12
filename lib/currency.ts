// Devise de la boutique : dirham marocain.
export const CURRENCY_CODE = "MAD";

// Texte affiché après le montant. Mets "DH" si tu préfères ("250 DH").
const SUFFIX = "MAD";

const whole = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });
const decimal = new Intl.NumberFormat("fr-FR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatPrice(value: unknown) {
  const amount = Number(value);
  const text = Number.isInteger(amount)
    ? whole.format(amount)
    : decimal.format(amount);
  return `${text}\u00a0${SUFFIX}`;
}