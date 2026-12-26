
import { db } from "../database";

export type CategoryRecord = {
  id: string;
  name: string;
  type: "expense" | "income";
  icon: string;
  color: string;
  isDefault: number;
};

type CategoryRow = {
  id: string;
  name: string;
  type: "expense" | "income";
  icon: string;
  color: string;
  is_default: number;
};

function mapCategory(row: CategoryRow): CategoryRecord {
  return {
    id: row.id,
    name: row.name,
    type: row.type,
    icon: row.icon,
    color: row.color,
    isDefault: row.is_default,
  };
}

export const categoryRepository = {
  getAll(): CategoryRecord[] {
    const rows = db.getAllSync<CategoryRow>(
      "SELECT * FROM categories ORDER BY name ASC;"
    );

    return rows.map(mapCategory);
  },

  insert(category: CategoryRecord): void {
    db.runSync(
      `INSERT INTO categories
      (id, name, type, icon, color, is_default)
      VALUES (?, ?, ?, ?, ?, ?);`,
      [
        category.id,
        category.name,
        category.type,
        category.icon,
        category.color,
        category.isDefault,
      ]
    );
  },

  update(category: CategoryRecord): void {
    db.runSync(
      `UPDATE categories
      SET name = ?, type = ?, icon = ?, color = ?
      WHERE id = ?;`,
      [
        category.name,
        category.type,
        category.icon,
        category.color,
        category.id,
      ]
    );
  },

  usageCount(id: string): number {
    const result = db.getFirstSync<{ count: number }>(
      "SELECT COUNT(*) AS count FROM transactions WHERE category_id = ?;",
      [id]
    );

    return result?.count ?? 0;
  },

  delete(id: string): void {
    if (id === "other-expense" || id === "other-income") {
      throw new Error("The Other category cannot be deleted.");
    }

    const count = this.usageCount(id);

    if (count > 0) {
      throw new Error(
        `Used by ${count} transactions. Move or delete them first.`
      );
    }

    db.runSync(
      "DELETE FROM categories WHERE id = ?;",
      [id]
    );
  },
};
