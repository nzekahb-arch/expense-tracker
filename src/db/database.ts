
import * as SQLite from "expo-sqlite";
import { SCHEMA_V1 } from "./schema";
import { defaultCategories } from "./seed";

export const db = SQLite.openDatabaseSync("expense.db");

export function initDb() {
  db.execSync("PRAGMA foreign_keys = ON;");

  const result = db.getFirstSync<{ user_version: number }>(
    "PRAGMA user_version;"
  );

  if (result && result.user_version >= 1) {
    return;
  }

  db.execSync(SCHEMA_V1);

  const insertCategory = db.prepareSync(
    `INSERT OR IGNORE INTO categories
    (id, name, type, icon, color, is_default)
    VALUES (?, ?, ?, ?, ?, ?);`
  );

  try {
    for (const category of defaultCategories) {
      insertCategory.executeSync([
        category.id,
        category.name,
        category.type,
        category.icon,
        category.color,
        category.is_default,
      ]);
    }
  } finally {
    insertCategory.finalizeSync();
  }

  db.execSync("PRAGMA user_version = 1;");
}

