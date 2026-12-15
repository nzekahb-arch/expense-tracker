
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, radius, spacing, typography } from "../../theme";

// 1. SUMMARY CARD


type SummaryCardProps = {
  balance: string;
  month: string;
  caption: string;
};

export function SummaryCard({
  balance,
  month,
  caption,
}: SummaryCardProps) {
  return (
    <View style={styles.summaryCard}>
      <View style={styles.summaryDecorationOne} />
      <View style={styles.summaryDecorationTwo} />

      <View style={styles.summaryTop}>
        <Text style={styles.summaryLabel}>
          Total balance
        </Text>

        <View style={styles.monthBadge}>
          <Text style={styles.monthText}>{month}</Text>
        </View>
      </View>

      <Text style={styles.balanceAmount}>{balance}</Text>

      <Text style={styles.summaryCaption}>
        {caption}
      </Text>
    </View>
  );
}


// 2. STAT CARD


type StatCardProps = {
  label: string;
  amount: string;
  kind: "income" | "expense";
};

export function StatCard({
  label,
  amount,
  kind,
}: StatCardProps) {
  const isIncome = kind === "income";

  return (
    <View style={styles.statCard}>
      <View style={styles.statHeader}>
        <View
          style={[
            styles.statIcon,
            {
              backgroundColor: isIncome
                ? colors.incomeSoft
                : colors.expenseSoft,
            },
          ]}
        >
          <Ionicons
            name={isIncome ? "arrow-down" : "arrow-up"}
            size={24}
            color={
              isIncome ? colors.income : colors.expense
            }
          />
        </View>

        <Text style={styles.statLabel}>{label}</Text>
      </View>

      <Text
        style={[
          styles.statAmount,
          {
            color: isIncome
              ? colors.income
              : colors.expense,
          },
        ]}
      >
        {amount}
      </Text>
    </View>
  );
}

// 3. SECTION HEADER

type SectionHeaderProps = {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function SectionHeader({
  title,
  actionLabel,
  onAction,
}: SectionHeaderProps) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>

      {actionLabel && (
        <Pressable onPress={onAction}>
          <Text style={styles.sectionAction}>
            {actionLabel}
          </Text>
        </Pressable>
      )}
    </View>
  );
}

// 4. PROGRESS BAR

type ProgressBarProps = {
  value: number;
};

export function ProgressBar({ value }: ProgressBarProps) {
  const progress = Math.min(Math.max(value, 0), 1);

  const progressColor =
    value > 1
      ? colors.expense
      : value >= 0.8
      ? colors.warning
      : colors.primary;

  return (
    <View style={styles.progressTrack}>
      <View
        style={[
          styles.progressFill,
          {
            width: `${progress * 100}%`,
            backgroundColor: progressColor,
          },
        ]}
      />
    </View>
  );
}

// 5. TRANSACTION ITEM

type TransactionItemProps = {
  title: string;
  category: string;
  time: string;
  amount: string;
  type: "income" | "expense";
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  iconBackground: string;
  onPress?: () => void;
};

export function TransactionItem({
  title,
  category,
  time,
  amount,
  type,
  icon,
  iconColor,
  iconBackground,
  onPress,
}: TransactionItemProps) {
  return (
    <Pressable
      style={styles.transactionRow}
      onPress={onPress}
    >
      <View
        style={[
          styles.transactionIcon,
          { backgroundColor: iconBackground },
        ]}
      >
        <Ionicons
          name={icon}
          size={28}
          color={iconColor}
        />
      </View>

      <View style={styles.transactionInfo}>
        <Text style={styles.transactionTitle}>
          {title}
        </Text>

        <Text style={styles.transactionSubtitle}>
          {category} · {time}
        </Text>
      </View>

      <Text
        style={[
          styles.transactionAmount,
          {
            color:
              type === "income"
                ? colors.income
                : colors.expense,
          },
        ]}
      >
        {type === "income" ? "+" : "−"}{amount}
      </Text>
    </Pressable>
  );
}

// COMPONENT STYLES

const styles = StyleSheet.create({
  summaryCard: {
    backgroundColor: colors.primary,
    borderRadius: radius.xl,
    padding: spacing.xl,
    minHeight: 180,
    justifyContent: "center",
    overflow: "hidden",
  },

  summaryDecorationOne: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "rgba(255,255,255,0.07)",
    right: -30,
    top: -20,
  },

  summaryDecorationTwo: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "rgba(255,255,255,0.05)",
    right: 30,
    bottom: -80,
  },

  summaryTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.lg,
  },

  summaryLabel: {
    color: colors.surface,
    fontSize: 16,
  },

  monthBadge: {
    backgroundColor: "rgba(255,255,255,0.18)",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
  },

  monthText: {
    color: colors.surface,
    fontSize: 14,
    fontWeight: "600",
  },

  balanceAmount: {
    color: colors.surface,
    fontSize: 38,
    fontWeight: "700",
    marginBottom: spacing.sm,
  },

  summaryCaption: {
    color: colors.surface,
    fontSize: 15,
  },

  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.xl,
    padding: spacing.lg,
    minHeight: 112,
    justifyContent: "space-between",
  },

  statHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },

  statIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    justifyContent: "center",
    alignItems: "center",
  },

  statLabel: {
    color: colors.text2,
    fontSize: 15,
  },

  statAmount: {
    fontSize: 23,
    fontWeight: "700",
    marginTop: spacing.sm,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  sectionTitle: {
    ...typography.h2,
    color: colors.ink,
  },

  sectionAction: {
    color: colors.primary,
    fontSize: 15,
    fontWeight: "600",
  },

  progressTrack: {
    width: "100%",
    height: 10,
    backgroundColor: colors.muted,
    borderRadius: radius.full,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    borderRadius: radius.full,
  },

  transactionRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.lg,
    minHeight: 88,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.md,
  },

  transactionIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.full,
    justifyContent: "center",
    alignItems: "center",
  },

  transactionInfo: {
    flex: 1,
  },

  transactionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.ink,
  },

  transactionSubtitle: {
    fontSize: 14,
    color: colors.text2,
    marginTop: 2,
  },

  transactionAmount: {
    fontSize: 16,
    fontWeight: "600",
  },
});
