# Expense Tracker App

A mobile Expense Tracker application built with **React Native, Expo and TypeScript**. The app provides a simple interface for viewing income and expenses, browsing transactions, and adding or editing transaction details.

This project is being developed as part of the Mobile Development Mentorship Programme.

## Features

### Dashboard
- Displays total balance, income and expenses.
- Shows a list of recent transactions.
- Uses reusable summary and transaction components.

### Transactions
- Displays transactions grouped by date.
- Filter transactions by All, Income and Expense.
- Open individual transaction details.

### Transaction Details
- Displays transaction amount, category, date, time, type and note.
- Provides navigation to edit a transaction.
- Includes a delete confirmation dialog.

### Add and Edit Transactions
- Reusable form for adding and editing transactions.
- Select Income or Expense.
- Enter transaction amount and title.
- Select a category.
- Choose a transaction date.
- Add an optional note.
- Validate required fields before submission.

### Other Screens
- Budgets screen (placeholder).
- Insights screen (placeholder).
- Bottom tab navigation with a central Add Transaction button.

## Technology Stack

- **React Native** – Mobile application framework.
- **Expo** – Development platform and tooling.
- **TypeScript** – Programming language.
- **Expo Router** – File-based navigation.
- **React Hook Form** – Form handling.
- **Zod** – Form validation.
- **React Native DateTimePicker** – Date selection.
- **Expo Vector Icons** – Icons.
- **JSON Design Tokens** – Shared colours, typography, spacing and border radius values.

## Project Structure

```text
expense-tracker/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   ├── transactions.tsx
│   │   ├── budgets.tsx
│   │   └── insights.tsx
│   ├── transaction/
│   │   ├── new.tsx
│   │   └── [id]/
│   │       ├── index.tsx
│   │       └── edit.tsx
│   └── _layout.tsx
├── components/
│   ├── dashboard/
│   │   └── TransactionItem.tsx
│   └── transaction/
│       └── TransactionForm.tsx
├── constants/
│   └── design-tokens.json
├── data/
│   ├── sample-transactions.ts
│   └── sample-categories.ts
├── theme/
│   └── index.ts
├── package.json
└── README.md
```

## Architecture

The application uses Expo Router for navigation.

- `app/` contains the application's screens and navigation layouts.
- `app/(tabs)/` contains the main tab screens.
- `app/transaction/` contains the Add, Details and Edit transaction routes.
- `components/` contains reusable interface components.
- `data/` contains sample transaction and category data.
- `constants/` contains the shared design-token configuration.
- `theme/` exposes shared design values used throughout the application.

The transaction form is shared between the Add and Edit screens to reduce code duplication. Sample data is used to display transactions and populate the screens.

## Getting Started

### Prerequisites

- Node.js (LTS version recommended).
- npm.
- Visual Studio Code.
- Expo Go on an Android device, or an Android emulator.

### Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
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

## Current Development Status

This version covers the Week 1 and Week 2 development milestones:

- Project setup and dashboard.
- Shared theme and reusable components.
- Transaction history and filtering.
- Transaction details screen.
- Add and Edit transaction forms.
- Form validation and category/date pickers.
- Bottom navigation and modal presentation.
- Budgets and Insights placeholder screens.

**Note:** The application currently uses sample data. Persistent storage, full transaction CRUD functionality and data-driven budget and insights features are planned for later development milestones.

## Future Improvements

- Implement state management.
- Complete transaction creation, updating and deletion.
- Add category management.
- Store transactions using SQLite.
- Implement budgets and spending insights.
- Add automated tests.

## Author

Developed as part of the Mobile Development Mentorship Programme.
