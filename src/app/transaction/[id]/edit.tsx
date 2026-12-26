
import TransactionForm from "@/components/transaction/TransactionForm";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTransactions } from "../../../stores/transactionStore";
import { colors, spacing, typography } from "../../../theme";

export default function EditTransactionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const transactions = useTransactions((state) => state.items);
const editTransaction = useTransactions((state) => state.edit);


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

 return (
  <SafeAreaView style={styles.container}>
    <View style={styles.headerRow}>
      <Pressable
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Ionicons name="chevron-back" size={24} color={colors.ink} />
      </Pressable>

      <Text style={styles.title}>Edit transaction</Text>
    </View>

      <TransactionForm
        initialValues={{
  type: transaction.type,
  amount: String(transaction.amount),
  title: transaction.title,
  categoryId: transaction.categoryId,
  date: new Date(transaction.date),
  note: transaction.note ?? "",
}}
        buttonLabel="Update transaction"
        onSave={(values) => {
  editTransaction({
    id: transaction.id,
    type: values.type,
    title: values.title.trim(),
    amount: Number(values.amount),
    categoryId: values.categoryId,
    date: values.date.toISOString(),
    note: values.note.trim() || null,
  });

  router.back();
}}
      />

      
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: spacing.lg,
  },
  title: {
    ...typography.h1,
    color: colors.ink,
    marginBottom: spacing.xl,
  },
  back: {
    ...typography.label,
    color: colors.primary,
    marginTop: spacing.xl,
  },
  headerRow: {
  flexDirection: "row",
  alignItems: "center",
  columnGap: spacing.lg,
  marginBottom: spacing.xl,
},
backButton: {
  width: 44,
  height: 44,
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: colors.surface,
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: 12,
},
});
