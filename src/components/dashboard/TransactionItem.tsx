
import { Pressable, StyleSheet, Text } from "react-native";
import { colors, radius, spacing, typography } from "../../theme";

type TransactionItemProps = {
  title: string;
  category: string;
  date: string;
  amount: number;
  type: "income" | "expense";
  onPress: () => void;
};

export default function TransactionItem({
  title,
  category,
  date,
  amount,
  type,
  onPress,
}: TransactionItemProps) {
  const isIncome = type === "income";

  return (
    <Pressable style={styles.container} onPress={onPress}>
      <Pressable style={styles.details} onPress={onPress}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>
          {category} · {date}
        </Text>
      </Pressable>

      <Text
        style={[
          styles.amount,
          { color: isIncome ? colors.income : colors.expense },
        ]}
      >
        {isIncome ? "+" : "-"}₦{amount.toLocaleString("en-NG")}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  details: {
    flex: 1,
  },
  title: {
    ...typography.label,
    color: colors.ink,
  },
  subtitle: {
    ...typography.caption,
    color: colors.text2,
    marginTop: spacing.xs,
  },
  amount: {
    ...typography.label,
  },
});
