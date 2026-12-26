/// <reference types="jest" />

import { transactionSchema } from "../validation";

describe("Transaction form validation", () => {
  it("rejects zero amount, short title and future date", () => {
    const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const result = transactionSchema.safeParse({
      type: "expense",
      amount: "0",
      title: "a",
      categoryId: "food",
      date: tomorrow,
      note: "",
    });

    expect(result.success).toBe(false);

    if (!result.success) {
      const errors = result.error.issues.map((issue) => issue.message);

      expect(errors).toEqual(
        expect.arrayContaining([
          "Enter an amount greater than 0",
          "Add a short title (2–40 characters)",
          "Date can't be in the future",
        ]),
      );
    }
  });
});
