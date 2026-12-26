import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ProgressBar,
  SectionHeader,
  StatCard,
  SummaryCard,
  TransactionItem,
} from "../../components/dashboard";
import { monthTotals } from "../../components/transaction/selectors";
import { useBudgets } from "../../stores/budgetStore";
import { useCategories } from "../../stores/categoryStore";
import { useSettings } from "../../stores/settingsStore";
import { useTransactions } from "../../stores/transactionStore";
import { colors, radius, spacing, typography } from "../../theme";

// DASHBOARD SCREEN

export default function DashboardScreen() {
  const router = useRouter();

  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour >= 5 && hour < 12) {
      return "Good morning";
    }

    if (hour >= 12 && hour < 17) {
      return "Good afternoon";
    }

    if (hour >= 17) {
      return "Good evening";
    }

    return "Hello";
  };

  const [greeting, setGreeting] = useState(getGreeting);

  useEffect(() => {
    const interval = setInterval(() => {
      setGreeting(getGreeting());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const profileName = useSettings((state) => state.name);

  const transactions = useTransactions((state) => state.items);
  const categories = useCategories((state) => state.items);
  const budgets = useBudgets((state) => state.items);

  const now = new Date();

  const currentMonth = `${now.getFullYear()}-${String(
    now.getMonth() + 1,
  ).padStart(2, "0")}`;

  const totals = monthTotals(transactions, currentMonth);

  const monthLabel = now.toLocaleDateString("en-NG", {
    month: "long",
    year: "numeric",
  });

  const formatMoney = (amount: number) => `₦${amount.toLocaleString("en-NG")}`;

  const balanceLabel = `${
    totals.balance < 0 ? "-₦" : "₦"
  }${Math.abs(totals.balance).toLocaleString("en-NG")}`;

  const netChange = `${
    totals.balance >= 0 ? "+" : "-"
  }${formatMoney(Math.abs(totals.balance))} net this month`;

  const monthlyBudget = budgets.find(
    (budget) => budget.month === currentMonth && budget.categoryId === "all",
  );

  const budgetLimit = monthlyBudget?.amount ?? 0;
  const budgetSpent = totals.expenses;

  const budgetPercentage = budgetLimit > 0 ? budgetSpent / budgetLimit : 0;

  const remainingBudget = budgetLimit - budgetSpent;

  const recentTransactions = [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* 1. DASHBOARD HEADER */}

        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{greeting}</Text>

            <Text style={styles.userName}>{profileName}</Text>
          </View>

          <Pressable
            style={styles.settingsButton}
            onPress={() => router.push("./settings")}
          >
            <Ionicons name="settings-outline" size={27} color={colors.ink} />
          </Pressable>
        </View>

        {/* 2. TOTAL BALANCE */}

        <SummaryCard
          balance={balanceLabel}
          month={monthLabel}
          caption={netChange}
        />

        {/* 3. INCOME AND EXPENSES */}

        <View style={styles.statsContainer}>
          <StatCard
            label="Income"
            amount={formatMoney(totals.income)}
            kind="income"
          />

          <StatCard
            label="Expenses"
            amount={formatMoney(totals.expenses)}
            kind="expense"
          />
        </View>

        {/*4. MONTHLY BUDGET*/}

        <View style={styles.budgetCard}>
          <View style={styles.budgetHeader}>
            <Text style={styles.budgetTitle}>Monthly budget</Text>

            <Text style={styles.budgetPercentage}>
              {budgetLimit > 0
                ? `${Math.round(budgetPercentage * 100)}% used`
                : "No budget set"}
            </Text>
          </View>

          <ProgressBar value={budgetPercentage} />

          {budgetLimit > 0 ? (
            <>
              <Text style={styles.budgetSpent}>{formatMoney(budgetSpent)}</Text>

              <Text style={styles.secondaryText}>
                {" "}
                of {formatMoney(budgetLimit)} ·{" "}
                {remainingBudget >= 0
                  ? `${formatMoney(remainingBudget)} left`
                  : `${formatMoney(Math.abs(remainingBudget))} over`}
              </Text>
            </>
          ) : (
            <Text style={styles.secondaryText}>
              Set an overall monthly budget to track your spending.
            </Text>
          )}
        </View>

        {/* 5. RECENT TRANSACTIONS */}

        <View style={styles.transactionsSection}>
          <SectionHeader
            title="Recent transactions"
            actionLabel="See all"
            onAction={() => router.push("../transactions")}
          />

          <View style={styles.transactionsCard}>
            {recentTransactions.length === 0 ? (
              <Text
                style={{
                  ...typography.bodySm,
                  color: colors.text2,
                  padding: spacing.lg,
                }}
              >
                No transactions yet.
              </Text>
            ) : (
              recentTransactions.map((transaction) => {
                const category = categories.find(
                  (item) => item.id === transaction.categoryId,
                );

                return (
                  <TransactionItem
                    key={transaction.id}
                    title={transaction.title}
                    category={category?.name ?? "Other"}
                    time={new Date(transaction.date).toLocaleTimeString(
                      "en-NG",
                      {
                        hour: "2-digit",
                        minute: "2-digit",
                      },
                    )}
                    amount={formatMoney(transaction.amount)}
                    type={transaction.type}
                    icon={
                      (category?.icon ??
                        "pricetag-outline") as keyof typeof Ionicons.glyphMap
                    }
                    iconColor={category?.color ?? colors.primary}
                    iconBackground={colors.primarySoft}
                    onPress={() =>
                      router.push(`../transaction/${transaction.id}`)
                    }
                  />
                );
              })
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ------------------------------------
// DASHBOARD STYLES
// ------------------------------------

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xxl,
    gap: spacing.lg,
  },

  // Header

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.sm,
  },

  greeting: {
    fontSize: 16,
    color: colors.text2,
    marginBottom: spacing.xs,
  },

  userName: {
    ...typography.display,
    color: colors.ink,
  },

  settingsButton: {
    width: 52,
    height: 52,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    alignItems: "center",
    justifyContent: "center",
  },

  // Income and expenses

  statsContainer: {
    flexDirection: "row",
    gap: spacing.lg,
  },

  // Budget

  budgetCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.xl,
    padding: spacing.lg,
    gap: spacing.md,
  },

  budgetHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  budgetTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.ink,
  },

  budgetPercentage: {
    fontSize: 15,
    color: colors.text2,
  },

  budgetDescription: {
    fontSize: 14,
  },

  budgetSpent: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.ink,
  },

  secondaryText: {
    color: colors.text2,
  },

  // Transactions

  transactionsSection: {
    gap: spacing.lg,
    marginTop: spacing.lg,
  },

  transactionsCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.xl,
    overflow: "hidden",
  },
});
