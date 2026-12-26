export function formatMoney(amount: number): string {
  return `₦${Math.abs(amount).toLocaleString("en-NG")}`;
}
