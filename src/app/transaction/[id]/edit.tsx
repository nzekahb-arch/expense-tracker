
import TransactionForm from "@/components/transaction/TransactionForm";
import { sampleCategories } from "@/data/sample-categories";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { sampleTransactions } from "../../../data/sample-transactions";
import { colors, spacing, typography } from "../../../theme";

export default function EditTransactionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const transaction = sampleTransactions.find(
    (item) => item.id === id
  );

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
    <View style={styles.container}>
      <Text style={styles.title}>Edit transaction</Text>

      <TransactionForm
        initialValues={{
          type: transaction.type,
          amount: String(transaction.amount),
          title: transaction.title,
          categoryId:
            sampleCategories.find(
              (item) => item.name === transaction.category
            )?.id ?? "",
          date: new Date(),
          note: transaction.note ?? "",
        }}
        buttonLabel="Update transaction"
        onSave={(values) => {
          console.log({
            ...values,
            amount: Number(values.amount),
            id: transaction.id,
          });

          router.back();
        }}
      />

      
    </View>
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
});
