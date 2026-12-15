
import { Pressable, SectionList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { sampleTransactions } from "../../data/sample-transactions";

import { useRouter } from "expo-router";
import { useState } from "react";
import TransactionItem from "../../components/dashboard/TransactionItem";
import { colors, radius, spacing, typography } from "../../theme";

export default function Transactions() {

  const router = useRouter();
  const [selectedFilter, setSelectedFilter] = useState("All");
  const filteredTransactions = sampleTransactions.filter((item) => {
  if (selectedFilter === "All") return true;

  return item.type === selectedFilter.toLowerCase();
});

const groupedTransactions = filteredTransactions.reduce(
  (groups, transaction) => {
    const date = transaction.date;

    if (!groups[date]) {
      groups[date] = [];
    }

    groups[date].push(transaction);

    return groups;
  },
  {} as Record<string, typeof sampleTransactions>
);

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
  sections={Object.entries(groupedTransactions).map(([date, transactions]) => ({
    title: date,
    data: transactions,
  }))}
  keyExtractor={(item) => item.id}
  renderSectionHeader={({ section }) => (
    <Text style={styles.sectionHeader}>{section.title}</Text>
  )}
  renderItem={({ item }) => (
    <TransactionItem
      title={item.title}
      category={item.category}
      date={item.date}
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
