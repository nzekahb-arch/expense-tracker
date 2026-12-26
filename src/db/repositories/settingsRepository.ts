
import { db } from "../database";

export const settingsRepository = {
  get(key: string): string | null {
    const result = db.getFirstSync<{ value: string }>(
      "SELECT value FROM settings WHERE key = ?;",
      [key]
    );

    return result?.value ?? null;
  },

  set(key: string, value: string): void {
    db.runSync(
      `INSERT INTO settings (key, value)
       VALUES (?, ?)
       ON CONFLICT(key)
       DO UPDATE SET value = excluded.value;`,
      [key, value]
    );
  },
};
