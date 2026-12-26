import { colors } from "../../theme";

export function budgetProgressColor(value: number): string {
  if (value > 1) {
    return colors.expense;
  }

  if (value >= 0.8) {
    return colors.warning;
  }

  return colors.primary;
}
export function dailyBudgetAllowance(
  remainingAmount: number,
  daysInMonth: number,
  currentDay: number,
): number {
  const daysLeft = Math.max(daysInMonth - currentDay + 1, 1);

  return Math.max(remainingAmount, 0) / daysLeft;
}
