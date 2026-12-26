import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCategories } from "../../../stores/categoryStore";
import { useTransactions } from "../../../stores/transactionStore";
import { colors, radius, spacing, typography } from "../../../theme";



export default function TransactionDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  const transactions = useTransactions((state) => state.items);
  const categories = useCategories((state) => state.items);
  const removeTransaction = useTransactions((state) => state.remove);

  const transaction = transactions.find((item) => item.id === id);

  if (!transaction) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Transaction not found</Text>
        <Text style={styles.back} onPress={() => router.back()}>
          Go back
        </Text>
      </View>
    );
  }

  const isIncome = transaction.type === "income";

  const categoryName =
    categories.find((item) => item.id === transaction.categoryId)?.name ??
    "Other";

  const formattedDate = new Date(
    `${transaction.date.slice(0, 10)}T00:00:00`
  ).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <SafeAreaView style={styles.container}>
  <View style={styles.headerRow}>
    <Pressable
      style={styles.backButton}
      onPress={() => router.back()}
    >
      <Ionicons name="chevron-back" size={24} color={colors.ink} />
    </Pressable>

    <Text style={styles.heading}>Transaction Details</Text>
  </View>

      <View style={styles.amountCard}>
        <Text style={styles.label}>Amount</Text>
        <Text
          style={[
            styles.amount,
            { color: isIncome ? colors.income : colors.expense },
          ]}
        >
          {isIncome ? "+" : "-"}₦
          {transaction.amount.toLocaleString("en-NG")}
        </Text>
        <Text style={styles.category}>{categoryName}</Text>
      </View>

      <View style={styles.detailsCard}>
        <DetailRow label="Title" value={transaction.title} />
        <DetailRow label="Category" value={categoryName} />
        <DetailRow label="Date" value={formattedDate} />
        <DetailRow
          label="Type"
          value={isIncome ? "Income" : "Expense"}
        />
        <DetailRow label="Note" value={transaction.note ?? "—"} />
      </View>

      <Text
        style={styles.back}
        onPress={() => router.push(`/transaction/${id}/edit`)}
      >
        Edit transaction
      </Text>

      <Text style={styles.back} onPress={() => router.back()}>
        Go back
      </Text>

      <Pressable onPress={() => setDeleteModalVisible(true)}>
        <Text style={styles.deleteButton}>Delete transaction</Text>
      </Pressable>

      <Modal
        visible={deleteModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setDeleteModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Delete transaction?</Text>

            <Text style={styles.modalMessage}>
              Are you sure you want to delete this transaction?
            </Text>

            <View style={styles.modalActions}>
              <Pressable
                style={styles.cancelButton}
                onPress={() => setDeleteModalVisible(false)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>

              <Pressable
                style={styles.confirmButton}
                onPress={() => {
  removeTransaction(transaction.id);
  setDeleteModalVisible(false);
  router.back();
}}
              >
                <Text style={styles.confirmText}>Delete</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: spacing.lg,
  },
  heading: {
    ...typography.h1,
    color: colors.ink,
    marginBottom: spacing.xl,
  },
  title: {
    ...typography.h2,
    color: colors.ink,
  },
  amountCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.xl,
    alignItems: "center",
    marginBottom: spacing.lg,
  },
  label: {
    ...typography.bodySm,
    color: colors.text2,
  },
  amount: {
    ...typography.display,
    marginVertical: spacing.sm,
  },
  category: {
    ...typography.body,
    color: colors.ink,
  },
  detailsCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowLabel: {
    ...typography.bodySm,
    color: colors.text2,
  },
  rowValue: {
    ...typography.bodySm,
    color: colors.ink,
    flexShrink: 1,
    textAlign: "right",
  },
  back: {
    ...typography.label,
    color: colors.primary,
    marginTop: spacing.xl,
  },
  deleteButton: {
    ...typography.label,
    color: colors.expense,
    marginTop: spacing.lg,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: spacing.lg,
  },
  modalContent: {
    width: "100%",
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.xl,
  },
  modalTitle: {
    ...typography.h2,
    color: colors.ink,
    marginBottom: spacing.sm,
  },
  modalMessage: {
    ...typography.body,
    color: colors.text2,
    marginBottom: spacing.xl,
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: spacing.md,
  },
  cancelButton: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.muted,
  },
  cancelText: {
    ...typography.label,
    color: colors.ink,
  },
  confirmButton: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.expense,
  },
  confirmText: {
    ...typography.label,
    color: colors.surface,
  },
  headerRow: {
  flexDirection: "row",
  alignItems: "center",
  marginBottom: spacing.xl,
  gap: spacing.md,
},
backButton: {
  width: 40,
  height: 40,
  justifyContent: "center",
  alignItems: "center",
},
});