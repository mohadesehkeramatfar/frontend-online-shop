export function formatPrice(amount: number) {
  return new Intl.NumberFormat("fa-IR", {
    maximumFractionDigits: 0
  }).format(amount);
}

export function formatToman(amount: number) {
  return `${formatPrice(amount)} تومان`;
}
