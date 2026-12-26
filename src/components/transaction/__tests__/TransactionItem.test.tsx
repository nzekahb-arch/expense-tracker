/// <reference types="jest" />

import { render } from "@testing-library/react-native";
import { TransactionItem } from "../../dashboard";

describe("TransactionItem", () => {
  it("shows the expense title and negative amount", async () => {
    const { getByText } = await render(
      <TransactionItem
        title="Weekly groceries"
        category="Food"
        time="10:30 AM"
        amount="₦12,500"
        type="expense"
        icon="fast-food-outline"
        iconColor="#F97316"
        iconBackground="#FFF0E5"
      />,
    );

    expect(getByText("Weekly groceries")).toBeTruthy();
    expect(getByText("−₦12,500")).toBeTruthy();
  });
});
