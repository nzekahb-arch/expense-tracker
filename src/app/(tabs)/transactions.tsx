import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, SectionList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import TransactionItem from "../../components/dashboard/TransactionItem";
import { useCategories } from "../../stores/categoryStore";
import { useTransactions } from "../../stores/transactionStore";
import { colors, radius, spacing, typography } from "../../theme";

function formatDateLabel(dateValue: string) {
  const dateOnly = dateValue.slice(0, 10);
  const transactionDate = new Date(`${dateOnly}T00:00:00`);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);

  if (transactionDate.getTime() === today.getTime()) {
    return "Today";
  }

  if (transactionDate.getTime() === yesterday.getTime()) {
    return "Yesterday";
  }

  return transactionDate.toLocaleDateString("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function Transactions() {
  const router = useRouter();
  const [selectedFilter, setSelectedFilter] = useState("All");

  const transactions = useTransactions((state) => state.items);
  const categories = useCategories((state) => state.items);

  const filteredTransactions = transactions.filter((item) => {
    if (selectedFilter === "All") return true;
    return item.type === selectedFilter.toLowerCase();
  });

  const groupedTransactions = filteredTransactions.reduce<
    Record<string, typeof filteredTransactions>
  >((groups, transaction) => {
    const date = transaction.date.slice(0, 10);

    if (!groups[date]) {
      groups[date] = [];
    }

    groups[date].push(transaction);
    return groups;
  }, {});

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Transactions</Text>
        <Text style={styles.subtitle}>Your recent activity</Text>
      </View>

      <View style={styles.filterContainer}>
        {["All", "Income", "Expense"].map((filter) => (
          <Pressable
            key={filter}
            style={[
              styles.filterChip,
              selectedFilter === filter && styles.selectedFilterChip,
            ]}
            onPress={() => setSelectedFilter(filter)}
          >
            <Text
              style={[
                styles.filterText,
                selectedFilter === filter && styles.selectedFilterText,
              ]}
            >
              {filter}
            </Text>
          </Pressable>
        ))}
      </View>

      <SectionList
        sections={Object.entries(groupedTransactions).map(
          ([date, sectionTransactions]) => ({
            title: formatDateLabel(date),
            data: sectionTransactions,
          })
        )}
        keyExtractor={(item) => item.id}
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionHeader}>{section.title}</Text>
        )}
        renderItem={({ item }) => (
          <TransactionItem
            title={item.title}
            category={
              categories.find((category) => category.id === item.categoryId)
                ?.name ?? "Other"
            }
            date={formatDateLabel(item.date)}
            amount={item.amount}
            type={item.type}
            onPress={() => router.push(`/transaction/${item.id}`)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>No transactions yet</Text>
            <Text style={styles.emptyMessage}>
              Your transactions will appear here.
            </Text>
          </View>
        }
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  header: {
    padding: spacing.lg,
  },
  title: {
    ...typography.h1,
    color: colors.ink,
  },
  subtitle: {
    ...typography.bodySm,
    color: colors.text2,
    marginTop: spacing.xs,
  },
  list: {
    paddingHorizontal: spacing.lg,
  },
  filterContainer: {
    flexDirection: "row",
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  filterChip: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.full,
    backgroundColor: colors.muted,
    borderWidth: 1,
    borderColor: colors.border,
  },
  selectedFilterChip: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterText: {
    ...typography.label,
    color: colors.text2,
  },
  selectedFilterText: {
    color: colors.surface,
  },
  sectionHeader: {
    ...typography.label,
    color: colors.ink,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  emptyContainer: {
    alignItems: "center",
    paddingVertical: spacing.xxl,
  },
  emptyTitle: {
    ...typography.h2,
    color: colors.ink,
  },
  emptyMessage: {
    ...typography.bodySm,
    color: colors.text2,
    marginTop: spacing.sm,
    textAlign: "center",
  },
});