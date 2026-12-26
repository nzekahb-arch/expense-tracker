import TransactionForm from "@/components/transaction/TransactionForm";
import { useRouter } from "expo-router";
import { useTransactions } from "../../stores/transactionStore";

export default function NewTransactionScreen() {
  const router = useRouter();
  const addTransaction = useTransactions((state) => state.add);

  return (
    <TransactionForm
      onSave={(values) => {
        addTransaction({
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
  );
}