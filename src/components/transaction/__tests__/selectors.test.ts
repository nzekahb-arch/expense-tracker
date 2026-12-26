/// <reference types="jest" />
import { monthTotals } from "../selectors";

describe("monthTotals", () => {
  const sampleTransactions = [
    {
      id: "1",
      type: "income" as const,
      title: "December salary",
      amount: 310000,
      categoryId: "salary",
      date: "2026-12-01",
      note: "Monthly salary",
    },
    {
      id: "2",
      type: "expense" as const,
      title: "Weekly groceries",
      amount: 12500,
      categoryId: "food",
      date: "2026-12-10",
      note: "Food shopping",
    },
    {
      id: "3",
      type: "expense" as const,
      title: "Transport",
      amount: 52500,
      categoryId: "transport",
      date: "2026-12-15",
      note: null,
    },
  ];

  it("calculates monthly income, expenses and balance", () => {
    const result = monthTotals(sampleTransactions, "2026-12");

    expect(result).toEqual({
      income: 310000,
      expenses: 65000,
      balance: 245000,
    });
  });
});
