
export const sampleTransactions = [
  {
    id: "1",
    title: "Weekly groceries",
    category: "Food",
    date: "Today",
    amount: 12500,
    type: "expense" as const,
    time: "10:30 AM",
    note: "Weekly food shopping",
  },
  {
    id: "2",
    title: "Ride to office",
    category: "Transport",
    date: "Today",
    amount: 4800,
    type: "expense" as const,
    time: "8:15 AM",
    note: "Morning commute",
  },
  {
    id: "3",
    title: "December salary",
    category: "Salary",
    date: "Yesterday",
    amount: 310000,
    type: "income" as const,
    time: "9:00 AM",
    note: "Monthly salary",
  },
];
