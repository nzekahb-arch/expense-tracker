import { useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ProgressBar } from "../../components/dashboard";
import { useBudgets } from "../../stores/budgetStore";
import { useCategories } from "../../stores/categoryStore";
import { useTransactions } from "../../stores/transactionStore";
import { colors, radius, spacing, typography } from "../../theme";

export default function Budgets() {
  const transactions = useTransactions((state) => state.items);
  const budgets = useBudgets((state) => state.items);

  const addBudget = useBudgets((state) => state.add);

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState("all");
  const [amount, setAmount] = useState("");
  const [budgetError, setBudgetError] = useState("");

  const handleSaveBudget = () => {
    if (!/^\d+$/.test(amount) || Number(amount) <= 0) {
      setBudgetError("Enter a valid amount greater than 0");
      return;
    }

    if (Number(amount) > 100_000_000) {
      setBudgetError("Amount is too large");
      return;
    }

    addBudget({
      month: currentMonth,
      categoryId: selectedCategoryId,
      amount: Number(amount),
    });

    setAmount("");
    setSelectedCategoryId("all");
    setBudgetError("");
    setModalVisible(false);
  };

  const categories = useCategories((state) => state.items);

  const now = new Date();

  const currentMonth = `${now.getFullYear()}-${String(
    now.getMonth() + 1,
  ).padStart(2, "0")}`;

  const monthLabel = now.toLocaleDateString("en-NG", {
    month: "long",
    year: "numeric",
  });

  const monthlyExpenses = transactions.filter(
    (item) => item.type === "expense" && item.date.startsWith(currentMonth),
  );

  const totalSpent = monthlyExpenses.reduce(
    (total, item) => total + item.amount,
    0,
  );

  const totalBudget = budgets.find(
    (budget) => budget.month === currentMonth && budget.categoryId === "all",
  );

  const budgetLimit = totalBudget?.amount ?? 0;

  const remainingBudget = budgetLimit - totalSpent;

  const daysInMonth = new Date(
    now.getFullYear(),
    now.getMonth() + 1,
    0,
  ).getDate();

  const daysLeft = daysInMonth - now.getDate() + 1;

  const perDay = Math.max(remainingBudget, 0) / daysLeft;

  const categoryBudgets = budgets.filter(
    (budget) => budget.categoryId !== "all",
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Budgets</Text>

        <Text style={styles.monthLabel}>{monthLabel}</Text>

        <View style={styles.budgetCard}>
          <Text style={styles.cardTitle}>Monthly budget</Text>

          {budgetLimit > 0 ? (
            <>
              <Text style={styles.amount}>
                ₦{totalSpent.toLocaleString("en-NG")}
              </Text>

              <Text style={styles.secondaryText}>
                of ₦{budgetLimit.toLocaleString("en-NG")}
              </Text>

              <ProgressBar value={totalSpent / budgetLimit} />

              <Text style={styles.secondaryText}>
                {remainingBudget >= 0
                  ? `₦${remainingBudget.toLocaleString("en-NG")} left`
                  : `₦${Math.abs(remainingBudget).toLocaleString("en-NG")} over budget`}
              </Text>

              <Text style={styles.secondaryText}>
                Daily allowance: ₦{Math.round(perDay).toLocaleString("en-NG")}
              </Text>
            </>
          ) : (
            <>
              <Text style={styles.secondaryText}>
                No monthly budget set yet.
              </Text>

              <Text style={styles.secondaryText}>
                Spending so far: ₦{totalSpent.toLocaleString("en-NG")}
              </Text>
            </>
          )}
        </View>
        <Pressable
          style={styles.addBudgetButton}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.addBudgetButtonText}>+ Set budget</Text>
        </Pressable>

        {categoryBudgets.map((budget) => {
          const category = categories.find(
            (item) => item.id === budget.categoryId,
          );

          const spent = monthlyExpenses
            .filter((item) => item.categoryId === budget.categoryId)
            .reduce((total, item) => total + item.amount, 0);

          const used = spent / budget.amount;
          const left = budget.amount - spent;
          const dailyAllowance = Math.max(left, 0) / daysLeft;

          return (
            <View key={budget.id} style={styles.budgetCard}>
              <Text style={styles.cardTitle}>
                {category?.name ?? "Category"}
              </Text>

              <Text style={styles.amount}>
                ₦{spent.toLocaleString("en-NG")}
              </Text>

              <Text style={styles.secondaryText}>
                of ₦{budget.amount.toLocaleString("en-NG")}
              </Text>

              <ProgressBar value={used} />

              <Text style={styles.secondaryText}>
                {left >= 0
                  ? `₦${left.toLocaleString("en-NG")} left`
                  : `₦${Math.abs(left).toLocaleString("en-NG")} over`}
              </Text>

              <Text style={styles.secondaryText}>
                Daily allowance: ₦
                {Math.round(dailyAllowance).toLocaleString("en-NG")}
              </Text>
            </View>
          );
        })}
      </ScrollView>
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Set monthly budget</Text>

            <Text style={styles.modalLabel}>Choose category</Text>

            <View style={styles.categoryOptions}>
              <Pressable
                style={[
                  styles.categoryOption,
                  selectedCategoryId === "all" && styles.selectedCategoryOption,
                ]}
                onPress={() => setSelectedCategoryId("all")}
              >
                <Text
                  style={[
                    styles.categoryOptionText,
                    selectedCategoryId === "all" &&
                      styles.selectedCategoryOptionText,
                  ]}
                >
                  All categories
                </Text>
              </Pressable>

              {categories
                .filter((category) => category.type === "expense")
                .map((category) => (
                  <Pressable
                    key={category.id}
                    style={[
                      styles.categoryOption,
                      selectedCategoryId === category.id &&
                        styles.selectedCategoryOption,
                    ]}
                    onPress={() => setSelectedCategoryId(category.id)}
                  >
                    <Text
                      style={[
                        styles.categoryOptionText,
                        selectedCategoryId === category.id &&
                          styles.selectedCategoryOptionText,
                      ]}
                    >
                      {category.name}
                    </Text>
                  </Pressable>
                ))}
            </View>

            <Text style={styles.modalLabel}>Budget amount (₦)</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter budget amount"
              placeholderTextColor={colors.text3}
              keyboardType="number-pad"
              value={amount}
              onChangeText={(value) => {
                setAmount(value);
                setBudgetError("");
              }}
            />

            {!!budgetError && (
              <Text style={styles.errorText}>{budgetError}</Text>
            )}

            <Pressable style={styles.saveButton} onPress={handleSaveBudget}>
              <Text style={styles.saveButtonText}>Save budget</Text>
            </Pressable>

            <Pressable onPress={() => setModalVisible(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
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
  budgetCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.xl,
    padding: spacing.lg,
    marginTop: spacing.lg,
    gap: spacing.md,
  },
  cardTitle: {
    ...typography.h2,
    color: colors.ink,
  },
  amount: {
    ...typography.h1,
    color: colors.ink,
  },
  secondaryText: {
    ...typography.bodySm,
    color: colors.text2,
  },
  addBudgetButton: {
    backgroundColor: colors.primary,
    padding: spacing.md,
    borderRadius: radius.md,
    alignItems: "center",
    marginTop: spacing.lg,
  },
  addBudgetButtonText: {
    ...typography.label,
    color: colors.surface,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  modalContent: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
  },
  modalTitle: {
    ...typography.h2,
    color: colors.ink,
    marginBottom: spacing.md,
  },
  modalLabel: {
    ...typography.label,
    color: colors.ink,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  categoryOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
  categoryOption: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.muted,
  },
  selectedCategoryOption: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryOptionText: {
    ...typography.caption,
    color: colors.text2,
  },
  selectedCategoryOptionText: {
    color: colors.surface,
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    color: colors.ink,
    ...typography.body,
  },
  errorText: {
    ...typography.caption,
    color: colors.expense,
    marginTop: spacing.sm,
  },
  saveButton: {
    backgroundColor: colors.primary,
    padding: spacing.md,
    borderRadius: radius.md,
    alignItems: "center",
    marginTop: spacing.lg,
  },
  saveButtonText: {
    ...typography.label,
    color: colors.surface,
  },
  cancelText: {
    ...typography.label,
    color: colors.primary,
    textAlign: "center",
    marginTop: spacing.md,
    padding: spacing.sm,
  },
});
