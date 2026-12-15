

import { Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import { ProgressBar, SectionHeader, StatCard, SummaryCard, TransactionItem } from "../../components/dashboard";


import { colors, radius, spacing, typography } from "../../theme";

// DASHBOARD SCREEN

export default function DashboardScreen() {
  const router = useRouter();

  // Dashboard sample data
  const dashboard = {
    name: "Bonaventure",
    balance: "₦245,000",
    month: "December 2026",
    netChange: "+₦245,000 net this month",

    income: "₦310,000",
    expenses: "₦65,000",

    budgetSpent: 65000,
    budgetLimit: 150000,

    transactions: [
      {
        id: "1",
        title: "Weekly groceries",
        category: "Food",
        time: "10:24",
        amount: "₦12,500",
        type: "expense" as const,
        icon: "fast-food-outline" as const,
        iconColor: "#F97316",
        iconBackground: "#FFF0E5",
      },
      {
        id: "2",
        title: "Ride to office",
        category: "Transport",
        time: "08:10",
        amount: "₦4,800",
        type: "expense" as const,
        icon: "car-outline" as const,
        iconColor: "#3B82F6",
        iconBackground: "#E5F0FF",
      },
      {
        id: "3",
        title: "December salary",
        category: "Salary",
        time: "17:45",
        amount: "₦310,000",
        type: "income" as const,
        icon: "cash-outline" as const,
        iconColor: colors.income,
        iconBackground: colors.incomeSoft,
      },
    ],
  };

  const budgetPercentage =
    dashboard.budgetSpent / dashboard.budgetLimit;

  const remainingBudget =
    dashboard.budgetLimit - dashboard.budgetSpent;

  const formatMoney = (amount: number) =>
    `₦${amount.toLocaleString("en-NG")}`;

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={["top"]}
    >
      <StatusBar
        barStyle="dark-content"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* 1. DASHBOARD HEADER */}

        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>
              Good morning
            </Text>

            <Text style={styles.userName}>
              {dashboard.name}
            </Text>
          </View>

          <Pressable
            style={styles.settingsButton}
            onPress={() => router.push("./settings")}
          >
            <Ionicons
              name="settings-outline"
              size={27}
              color={colors.ink}
            />
          </Pressable>
        </View>

        {/* 2. TOTAL BALANCE */}

        <SummaryCard
          balance={dashboard.balance}
          month={dashboard.month}
          caption={dashboard.netChange}
        />

        {/* 3. INCOME AND EXPENSES */}

        <View style={styles.statsContainer}>
          <StatCard
            label="Income"
            amount={dashboard.income}
            kind="income"
          />

          <StatCard
            label="Expenses"
            amount={dashboard.expenses}
            kind="expense"
          />
        </View>

        {/*4. MONTHLY BUDGET*/}

        <View style={styles.budgetCard}>
          <View style={styles.budgetHeader}>
            <Text style={styles.budgetTitle}>
              Monthly budget
            </Text>

            <Text style={styles.budgetPercentage}>
              {Math.round(budgetPercentage * 100)}% used
            </Text>
          </View>

          <ProgressBar value={budgetPercentage} />

          <Text style={styles.budgetDescription}>
            <Text style={styles.budgetSpent}>
              {formatMoney(dashboard.budgetSpent)}
            </Text>

            <Text style={styles.secondaryText}>
              {" "}of {formatMoney(dashboard.budgetLimit)}
              {" "}· {formatMoney(remainingBudget)} left
            </Text>
          </Text>
        </View>

        {/* 5. RECENT TRANSACTIONS */}

        <View style={styles.transactionsSection}>
          <SectionHeader
            title="Recent transactions"
            actionLabel="See all"
            onAction={() => router.push("../transactions")}
          />

          <View style={styles.transactionsCard}>
            {dashboard.transactions.map((transaction) => (
              <TransactionItem
                key={transaction.id}
                title={transaction.title}
                category={transaction.category}
                time={transaction.time}
                amount={transaction.amount}
                type={transaction.type}
                icon={transaction.icon}
                iconColor={transaction.iconColor}
                iconBackground={transaction.iconBackground}
                onPress={() =>
                  router.push(`../transaction/${transaction.id}`)
                }
              />
            ))}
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
