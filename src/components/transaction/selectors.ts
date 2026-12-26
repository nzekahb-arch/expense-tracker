import type { TransactionRecord } from "../../db/repositories/transactionRepository";

export function monthTotals(
  items: TransactionRecord[],
  month: string
) {
  const monthlyTransactions = items.filter((item) =>
    item.date.startsWith(month)
  );

  const income = monthlyTransactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

  const expenses = monthlyTransactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

  return {
    income,
    expenses,
    balance: income - expenses,
  };
}