
import TransactionForm from "@/components/transaction/TransactionForm";
import { useRouter } from "expo-router";

export default function NewTransactionScreen() {
  const router = useRouter();

  return (
    <TransactionForm
      onSave={(values) => {
        console.log({
          ...values,
          amount: Number(values.amount),
        });

        router.back();
      }}
    />
  );
}
