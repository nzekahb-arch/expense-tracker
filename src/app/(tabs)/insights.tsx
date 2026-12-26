import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCategories } from "../../stores/categoryStore";
import { useTransactions } from "../../stores/transactionStore";
import { colors, radius, spacing, typography } from "../../theme";

import { BarChart, PieChart } from "react-native-gifted-charts";
import {
  monthlyIncomeExpenses,
  monthlyInsight,
  spendingByCategory,
} from "../../components/transaction/insightSelectors";

export default function Insights() {
  const transactions = useTransactions((state) => state.items);
  const categories = useCategories((state) => state.items);

  const now = new Date();

  const currentMonth = `${now.getFullYear()}-${String(
    now.getMonth() + 1,
  ).padStart(2, "0")}`;

  const monthLabel = now.toLocaleDateString("en-NG", {
    month: "long",
    year: "numeric",
  });

  const spendingData = spendingByCategory(
    transactions,
    categories,
    currentMonth,
  );

  const monthlyData = monthlyIncomeExpenses(transactions, currentMonth);

  const hasExpenses = spendingData.total > 0;
  const insight = monthlyInsight(transactions, categories, currentMonth);
  const pieData = spendingData.slices.map((item) => ({
    value: item.amount,
    color: item.color,
    text: item.name,
  }));

  const groupedBarData = monthlyData.flatMap((item) => [
    {
      value: item.income,
      label: item.label,
      frontColor: colors.income,
      spacing: 2,
      labelWidth: 32,
      labelTextStyle: {
        color: colors.text2,
        fontSize: 11,
      },
    },
    {
      value: item.expenses,
      frontColor: colors.expense,
      spacing: 12,
    },
  ]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Insights</Text>

        <Text style={styles.monthLabel}>{monthLabel}</Text>

        <View style={styles.chartCard}>
          <Text style={styles.sectionTitle}>Spending by category</Text>

          {hasExpenses ? (
            <>
              <View style={styles.donutContainer}>
                <PieChart
                  data={pieData}
                  donut
                  radius={105}
                  innerRadius={68}
                  innerCircleColor={colors.surface}
                  centerLabelComponent={() => (
                    <View style={styles.donutCenter}>
                      <Text style={styles.centerLabel}>Total spent</Text>

                      <Text style={styles.centerAmount}>
                        ₦{spendingData.total.toLocaleString("en-NG")}
                      </Text>
                    </View>
                  )}
                />
              </View>

              <View style={styles.legend}>
                {spendingData.slices.map((item) => (
                  <View key={item.id} style={styles.legendRow}>
                    <View
                      style={[
                        styles.legendDot,
                        { backgroundColor: item.color },
                      ]}
                    />

                    <Text style={styles.legendName}>{item.name}</Text>

                    <Text style={styles.legendValue}>{item.percentage}%</Text>
                  </View>
                ))}
              </View>
            </>
          ) : (
            <Text style={styles.emptyMessage}>
              No expenses recorded for this month yet.
            </Text>
          )}
        </View>
        <View style={styles.chartCard}>
          <Text style={styles.sectionTitle}>Income vs expenses</Text>

          <View style={styles.barChartContainer}>
            <BarChart
              data={groupedBarData}
              barWidth={12}
              spacing={18}
              roundedTop
              hideRules
              noOfSections={4}
              yAxisTextStyle={{
                color: colors.text2,
                fontSize: 10,
              }}
              xAxisLabelTextStyle={{
                color: colors.text2,
                fontSize: 11,
              }}
            />
          </View>

          <View style={styles.barLegend}>
            <View style={styles.barLegendItem}>
              <View
                style={[styles.legendDot, { backgroundColor: colors.income }]}
              />
              <Text style={styles.legendName}>Income</Text>
            </View>

            <View style={styles.barLegendItem}>
              <View
                style={[styles.legendDot, { backgroundColor: colors.expense }]}
              />
              <Text style={styles.legendName}>Expenses</Text>
            </View>
          </View>
        </View>
        <View style={styles.insightCard}>
          <Text style={styles.insightHeading}>Your monthly insight</Text>

          <Text style={styles.insightTitle}>{insight.title}</Text>

          <Text style={styles.insightMessage}>{insight.message}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    padding: spacing.lg,
  },
  title: {
    ...typography.h1,
    color: colors.ink,
  },
  monthLabel: {
    ...typography.bodySm,
    color: colors.text2,
    marginTop: spacing.xs,
  },
  chartCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.xl,
    padding: spacing.lg,
    marginTop: spacing.lg,
  },
  sectionTitle: {
    ...typography.h2,
    color: colors.ink,
  },
  donutContainer: {
    alignItems: "center",
    marginVertical: spacing.lg,
  },
  donutCenter: {
    alignItems: "center",
    justifyContent: "center",
  },
  centerLabel: {
    ...typography.caption,
    color: colors.text2,
  },
  centerAmount: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.ink,
    marginTop: spacing.xs,
  },
  legend: {
    gap: spacing.md,
  },
  legendRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendName: {
    ...typography.bodySm,
    color: colors.ink,
    flex: 1,
  },
  legendValue: {
    ...typography.label,
    color: colors.ink,
  },
  emptyMessage: {
    ...typography.bodySm,
    color: colors.text2,
    textAlign: "center",
    paddingVertical: spacing.xl,
  },
  barChartContainer: {
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  barLegend: {
    flexDirection: "row",
    justifyContent: "center",
    gap: spacing.xl,
    marginTop: spacing.md,
  },
  barLegendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  insightCard: {
    backgroundColor: colors.primarySoft,
    borderRadius: radius.xl,
    padding: spacing.lg,
    marginTop: spacing.lg,
  },
  insightHeading: {
    ...typography.caption,
    color: colors.primaryDark,
    marginBottom: spacing.sm,
  },
  insightTitle: {
    ...typography.h2,
    color: colors.ink,
    marginBottom: spacing.sm,
  },
  insightMessage: {
    ...typography.bodySm,
    color: colors.ink,
  },
});
