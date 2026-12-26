/// <reference types="jest" />

import { dailyBudgetAllowance } from "../budgetSelectors";

describe("Daily budget allowance", () => {
  it("calculates ₦500 per day for ₦8,000 remaining on December 16", () => {
    const result = dailyBudgetAllowance(8000, 31, 16);

    expect(result).toBe(500);
  });
});
