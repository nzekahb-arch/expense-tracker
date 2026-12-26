import { db } from "../database";

export type TransactionRecord = {
  id: string;
  type: "expense" | "income";
  title: string;
  amount: number;
  categoryId: string;
  date: string;
  note: string | null;
};

type TransactionRow = {
  id: string;
  type: "expense" | "income";
  title: string;
  amount: number;
  category_id: string;
  date: string;
  note: string | null;
};

function mapTransaction(row: TransactionRow): TransactionRecord {
  return {
    id: row.id,
    type: row.type,
    title: row.title,
    amount: row.amount,
    categoryId: row.category_id,
    date: row.date,
    note: row.note,
  };
}

export const transactionRepository = {
  getAll(): TransactionRecord[] {
    const rows = db.getAllSync<TransactionRow>(
      "SELECT * FROM transactions ORDER BY date DESC;",
    );

    return rows.map(mapTransaction);
  },

  getById(id: string): TransactionRecord | null {
    const row = db.getFirstSync<TransactionRow>(
      "SELECT * FROM transactions WHERE id = ?;",
      [id],
    );

    return row ? mapTransaction(row) : null;
  },

  insert(transaction: TransactionRecord): void {
    db.runSync(
      `INSERT INTO transactions
      (id, type, title, amount, category_id, date, note)
      VALUES (?, ?, ?, ?, ?, ?, ?);`,
      [
        transaction.id,
        transaction.type,
        transaction.title,
        transaction.amount,
        transaction.categoryId,
        transaction.date,
        transaction.note,
      ],
    );
  },

  update(transaction: TransactionRecord): void {
    db.runSync(
      `UPDATE transactions
      SET type = ?, title = ?, amount = ?,
          category_id = ?, date = ?, note = ?
      WHERE id = ?;`,
      [
        transaction.type,
        transaction.title,
        transaction.amount,
        transaction.categoryId,
        transaction.date,
        transaction.note,
        transaction.id,
      ],
    );
  },

  delete(id: string): void {
    db.runSync("DELETE FROM transactions WHERE id = ?;", [id]);
  },
  deleteAll(): void {
    db.runSync("DELETE FROM transactions;");
  },
};
