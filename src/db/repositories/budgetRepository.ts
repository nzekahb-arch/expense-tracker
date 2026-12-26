import { db } from "../database";

export type BudgetRecord = {
  id: string;
  month: string;
  categoryId: string;
  amount: number;
};

type BudgetRow = {
  id: string;
  month: string;
  category_id: string;
  amount: number;
};

function mapBudget(row: BudgetRow): BudgetRecord {
  return {
    id: row.id,
    month: row.month,
    categoryId: row.category_id,
    amount: row.amount,
  };
}

export const budgetRepository = {
  getForMonth(month: string): BudgetRecord[] {
    const rows = db.getAllSync<BudgetRow>(
      "SELECT * FROM budgets WHERE month = ?;",
      [month],
    );

    return rows.map(mapBudget);
  },

  upsert(budget: BudgetRecord): void {
    db.runSync(
      `INSERT INTO budgets (id, month, category_id, amount)
       VALUES (?, ?, ?, ?)
       ON CONFLICT(month, category_id)
       DO UPDATE SET
  id = excluded.id,
  amount = excluded.amount;`,
      [budget.id, budget.month, budget.categoryId, budget.amount],
    );
  },

  delete(id: string): void {
    db.runSync("DELETE FROM budgets WHERE id = ?;", [id]);
  },
  deleteAll(): void {
    db.runSync("DELETE FROM budgets;");
  },
};
