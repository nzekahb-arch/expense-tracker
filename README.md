# Expense Tracker

A mobile application for tracking personal income and expenses, managing budgets, and understanding spending habits. Built with **React Native, Expo, and TypeScript** as part of the Mobile Development Mentorship Programme.

## Features

### Dashboard

- Displays the user's total balance, income, and expenses.
- Calculates totals using saved transaction data.
- Displays recent transactions.
- Shows a time-based greeting and the user's saved profile name.

### Transactions

- Displays transaction history grouped by date.
- Filters transactions by All, Income, and Expense.
- Opens individual transaction details.
- Supports persistent transaction creation, editing, and deletion.

### Add and Edit Transactions

- Reusable form for adding and editing transactions.
- Supports Income and Expense transaction types.
- Allows users to enter an amount, title, category, date, and optional note.
- Validates form inputs before saving.
- Saves changes to the local database.

### Categories

- Displays separate income and expense categories.
- Supports creating, editing, and deleting custom categories.
- Allows users to select category icons and colours.
- Prevents deletion of protected default categories and categories already linked to transactions.

### Budgets

- Supports monthly overall and category budgets.
- Displays total budget, amount spent, remaining budget, and daily allowance.
- Shows spending progress with colour-coded indicators.
- Highlights budget usage and overspending.

### Insights

- Displays spending distribution by category using a doughnut chart.
- Shows income-versus-expense trends over six months.
- Highlights spending insights based on transaction data.

### Settings

- Allows users to save their profile name.
- Supports Monday or Sunday as the first day of the week.
- Exports transaction records to CSV.
- Provides an option to reset transaction and budget data.
- Includes an About section with application information.

### Application Navigation and Branding

- Uses bottom tab navigation with a central Add Transaction action.
- Includes a branded application icon and native splash-screen configuration.
- Opens directly to the Home dashboard after launch.

## App Screenshots

The following screenshots showcase the main features of Expense Tracker.

| Dashboard                                | Transactions                                   | Transaction Details                                          |
| ---------------------------------------- | ---------------------------------------------- | ------------------------------------------------------------ |
| ![Dashboard](screenshots/dashboard.jpeg) | ![Transactions](screenshots/transactions.jpeg) | ![Transaction Details](screenshots/transaction-details.jpeg) |

| Budgets                              | Insights                               | Settings                               |
| ------------------------------------ | -------------------------------------- | -------------------------------------- |
| ![Budgets](screenshots/budgets.jpeg) | ![Insights](screenshots/insights.jpeg) | ![Settings](screenshots/settings.jpeg) |

## Technology Stack

- **React Native** – Mobile application framework.
- **Expo** – Development platform and tooling.
- **TypeScript** – Programming language.
- **Expo Router** – File-based navigation.
- **Zustand** – Application state management.
- **Expo SQLite** – Local persistent data storage.
- **React Hook Form** – Form handling.
- **Zod** – Form validation.
- **React Native DateTimePicker** – Date selection.
- **React Native Gifted Charts** – Data visualisations.
- **React Native SVG** – Chart rendering and vector graphics.
- **Expo File System** – CSV file creation.
- **Expo Sharing** – Sharing exported files.
- **JSON Design Tokens** – Shared colours, typography, spacing, and border-radius values.

## Architecture

The application uses a layered structure:

- **Screens and navigation:** Expo Router manages application screens and navigation.
- **Components:** Reusable interface components are organised by feature.
- **Database:** SQLite provides local persistent storage.
- **Repositories:** Database operations for transactions, categories, budgets, and settings are separated into repository modules.
- **State management:** Zustand stores manage application data and keep the screens synchronised with database changes.
- **Theme:** Shared design tokens provide consistent styling across the application.
- **Selectors and utilities:** Reusable functions calculate dashboard totals, budget progress, spending summaries, and formatted values.

The application loads saved data when it starts. Transaction, category, budget, and settings information is managed through the relevant stores and database repositories.

## Project Structure

```text
expense-tracker/
├── assets/
│   └── images/
├── src/
│   ├── app/
│   │   ├── (tabs)/
│   │   ├── transaction/
│   │   ├── _layout.tsx
│   │   └── categories.tsx
│   ├── assets/
│   │   └── images/
│   ├── components/
│   │   ├── dashboard/
│   │   ├── navigation/
│   │   └── transaction/
│   ├── constants/
│   │   └── design-tokens.json
│   ├── db/
│   ├── stores/
│   └── theme/
├── package.json
├── app.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (LTS version recommended).
- npm.
- Visual Studio Code or another code editor.
- Expo Go on an Android device, or an Android emulator.

### Installation

Clone the repository:

```bash
git clone https://github.com/nzekahb-arch/expense-tracker.git
```

Navigate into the project folder:

```bash
cd expense-tracker
```

Install dependencies:

```bash
npm install
```

### Run the Application

Start the Expo development server:

```bash
npx expo start
```

Scan the QR code using Expo Go on your Android device, or press `a` in the terminal to open the Android emulator.

## Testing

The project includes automated tests covering key application logic and components, including:

- Monthly income, expense, and balance calculations.
- Currency formatting.
- Transaction form validation.
- Budget progress colour thresholds.
- Daily budget allowance calculations.
- Transaction item rendering.

**Latest recorded test results:**

- Test suites: 6 passed.
- Tests: 9 passed.
- Snapshots: 0.

## Application Version

**Version:** 1.0.0

The application is being prepared for its v1.0.0 release as part of the Mobile Development Mentorship Programme.

## Future Improvements

Possible future enhancements include:

- Cloud backup and synchronisation.
- Recurring transactions.
- More advanced financial reports.
- Data import and restore.
- Additional budgeting and savings tools.

## Author

Developed as part of the Mobile Development Mentorship Programme.

## Repository

[Expense Tracker on GitHub](https://github.com/nzekahb-arch/expense-tracker)
