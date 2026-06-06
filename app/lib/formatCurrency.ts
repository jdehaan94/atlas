export function formatCurrencyPreview(currency: string[]): string {
  if (currency.length === 0) return "Unknown";
	if (currency.length === 1) return currency[0];

  return `${currency[0]}, ...`;
}
