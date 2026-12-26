/// <reference types="jest" />

import { formatMoney } from "../formatters";

describe("formatMoney", () => {
  it("formats positive amounts correctly", () => {
    expect(formatMoney(245000)).toBe("₦245,000");
  });

  it("formats negative amounts as positive display values", () => {
    expect(formatMoney(-12500)).toBe("₦12,500");
  });
});
