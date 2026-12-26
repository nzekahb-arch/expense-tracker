import type { CategoryRecord } from "../../db/repositories/categoryRepository";
import type { TransactionRecord } from "../../db/repositories/transactionRepository";

export function spendingByCategory(
  transactions: TransactionRecord[],
  categories: CategoryRecord[],
  month: string,
) {
  const expenses = transactions.filter(
    (item) => item.type === "expense" && item.date.startsWith(month),
  );

  const total = expenses.reduce((sum, item) => sum + item.amount, 0);

  const grouped = new Map<string, number>();

  expenses.forEach((item) => {
    grouped.set(
      item.categoryId,
      (grouped.get(item.categoryId) ?? 0) + item.amount,
    );
  });

  const sorted = Array.from(grouped.entries())
    .map(([id, amount]) => {
      const category = categories.find((item) => item.id === id);

      return {
        id,
        name: category?.name ?? "Other",
        amount,
        color: category?.color ?? "#94A3B8",
      };
    })
    .sort((a, b) => b.amount - a.amount);

  const topFive = sorted.slice(0, 5);

  const otherAmount = sorted
    .slice(5)
    .reduce((sum, item) => sum + item.amount, 0);

  if (otherAmount > 0) {
    topFive.push({
      id: "other-remaining",
      name: "Other",
      amount: otherAmount,
      color: "#94A3B8",
    });
  }

  return {
    total,
    slices: topFive.map((item) => ({
      ...item,
      percentage: total > 0 ? Math.round((item.amount / total) * 100) : 0,
    })),
  };
}

export function monthlyIncomeExpenses(
  transactions: TransactionRecord[],
  currentMonth: string,
) {
  const [year, month] = currentMonth.split("-").map(Number);

  return Array.from({ length: 6 }, (_, index) => {
    const date = new Date(year, month - 1 - 5 + index, 1);

    const monthKey = `${date.getFullYear()}-${String(
      date.getMonth() + 1,
    ).padStart(2, "0")}`;

    const monthlyTransactions = transactions.filter((item) =>
      item.date.startsWith(monthKey),
    );

    return {
      month: monthKey,
      label: date.toLocaleDateString("en-NG", {
        month: "short",
      }),
      income: monthlyTransactions
        .filter((item) => item.type === "income")
        .reduce((sum, item) => sum + item.amount, 0),
      expenses: monthlyTransactions
        .filter((item) => item.type === "expense")
        .reduce((sum, item) => sum + item.amount, 0),
    };
  });
}
export function monthlyInsight(
  transactions: TransactionRecord[],
  categories: CategoryRecord[],
  currentMonth: string,
) {
  const [year, month] = currentMonth.split("-").map(Number);

  const previousDate = new Date(year, month - 2, 1);

  const previousMonth = `${previousDate.getFullYear()}-${String(
    previousDate.getMonth() + 1,
  ).padStart(2, "0")}`;

  const currentTransactions = transactions.filter((item) =>
    item.date.startsWith(currentMonth),
  );

  const previousTransactions = transactions.filter(
    (item) => item.type === "expense" && item.date.startsWith(previousMonth),
  );

  const income = currentTransactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const expenses = currentTransactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  if (expenses > income) {
    return {
      title: "Spending alert",
      message: "Your expenses are higher than your income this month.",
    };
  }

  const currentExpenses = currentTransactions.filter(
    (item) => item.type === "expense",
  );

  const categoryTotals = new Map<string, number>();

  currentExpenses.forEach((item) => {
    categoryTotals.set(
      item.categoryId,
      (categoryTotals.get(item.categoryId) ?? 0) + item.amount,
    );
  });

  const biggestCategory = Array.from(categoryTotals.entries()).sort(
    (a, b) => b[1] - a[1],
  )[0];

  if (!biggestCategory) {
    return {
      title: "No spending yet",
      message: "Your spending insights will appear when you record expenses.",
    };
  }

  const [categoryId, currentAmount] = biggestCategory;

  const previousAmount = previousTransactions
    .filter((item) => item.categoryId === categoryId)
    .reduce((sum, item) => sum + item.amount, 0);

  const categoryName =
    categories.find((item) => item.id === categoryId)?.name ?? "Other";

  if (previousAmount > 0 && currentAmount >= previousAmount * 1.2) {
    const increase = Math.round(
      ((currentAmount - previousAmount) / previousAmount) * 100,
    );

    return {
      title: "Spending increase",
      message: `${categoryName} spending is up ${increase}% compared with last month.`,
    };
  }

  return {
    title: "Biggest spending category",
    message: `${categoryName} is your biggest spending category this month.`,
  };
}
