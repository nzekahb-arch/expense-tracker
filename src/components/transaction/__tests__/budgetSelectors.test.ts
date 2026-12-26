/// <reference types="jest" />

import { colors } from "../../../theme";
import { budgetProgressColor } from "../budgetSelectors";

describe("Budget progress colours", () => {
  it("uses primary teal below 80%", () => {
    expect(budgetProgressColor(0.79)).toBe(colors.primary);
  });

  it("uses warning amber at 80%", () => {
    expect(budgetProgressColor(0.8)).toBe(colors.warning);
  });

  it("uses expense red above 100%", () => {
    expect(budgetProgressColor(1.01)).toBe(colors.expense);
  });
});
