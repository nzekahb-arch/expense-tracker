import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useCategories } from "@/stores/categoryStore";
import { useTransactions } from "@/stores/transactionStore";
import { File, Paths } from "expo-file-system";
import * as Sharing from "expo-sharing";
import { useState } from "react";
import { Linking } from "react-native";
import { useBudgets } from "../stores/budgetStore";
import { useSettings } from "../stores/settingsStore";
import { colors, radius, spacing, typography } from "../theme";

export default function SettingsScreen() {
  const router = useRouter();
  const clearTransactions = useTransactions((state) => state.clearAll);

  const clearBudgets = useBudgets((state) => state.clearAll);
  const transactions = useTransactions((state) => state.items);
  const categories = useCategories((state) => state.items);
  const savedName = useSettings((state) => state.name);
  const saveName = useSettings((state) => state.setName);
  const firstDayOfWeek = useSettings((state) => state.firstDayOfWeek);

  const saveFirstDayOfWeek = useSettings((state) => state.setFirstDayOfWeek);

  const [name, setName] = useState(savedName);

  const handleResetData = () => {
    Alert.alert(
      "Reset data?",
      "Delete all transactions and budgets? This can’t be undone.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            clearTransactions();
            clearBudgets();

            Alert.alert(
              "Data reset",
              "All transactions and budgets have been deleted. Your categories have been kept.",
            );
          },
        },
      ],
    );
  };

  const exportTransactions = async () => {
    try {
      if (!(await Sharing.isAvailableAsync())) {
        Alert.alert(
          "Sharing unavailable",
          "File sharing is not available on this device.",
        );
        return;
      }

      const quoteCsv = (value: string | number | null) =>
        `"${String(value ?? "").replace(/"/g, '""')}"`;

      const header = ["date", "type", "title", "category", "amount", "note"];

      const rows = transactions.map((transaction) => {
        const category =
          categories.find((item) => item.id === transaction.categoryId)?.name ??
          "Other";

        return [
          transaction.date,
          transaction.type,
          transaction.title,
          category,
          transaction.amount,
          transaction.note ?? "",
        ]
          .map(quoteCsv)
          .join(",");
      });

      const csv =
        "\uFEFF" + [header.map(quoteCsv).join(","), ...rows].join("\r\n");

      const today = new Date();
      const dateString = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0"),
      ].join("-");

      const file = new File(Paths.cache, `expenses-${dateString}.csv`);

      file.create({ overwrite: true });
      await file.write(csv);

      await Sharing.shareAsync(file.uri, {
        mimeType: "text/csv",
        dialogTitle: "Export transactions",
      });
    } catch (error) {
      console.error("CSV export failed:", error);
      Alert.alert("Export failed", "Unable to export your transactions.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
      </View>

      <View style={styles.profileCard}>
        <Text style={styles.sectionTitle}>Profile name</Text>

        <TextInput
          style={styles.nameInput}
          placeholder="Enter your name"
          placeholderTextColor={colors.text3}
          value={name}
          onChangeText={setName}
        />

        <Pressable
          style={styles.saveButton}
          onPress={() => {
            const trimmedName = name.trim();

            if (trimmedName.length >= 2) {
              saveName(trimmedName);
              setName(trimmedName);
              router.back();
            }
          }}
        >
          <Text style={styles.saveButtonText}>Save name</Text>
        </Pressable>
      </View>

      <View style={styles.profileCard}>
        <Text style={styles.sectionTitle}>First day of the week</Text>

        <View style={styles.weekSelector}>
          <Pressable
            style={[
              styles.weekOption,
              firstDayOfWeek === "monday" && styles.selectedWeekOption,
            ]}
            onPress={() => saveFirstDayOfWeek("monday")}
          >
            <Text
              style={[
                styles.weekOptionText,
                firstDayOfWeek === "monday" && styles.selectedWeekOptionText,
              ]}
            >
              Monday
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.weekOption,
              firstDayOfWeek === "sunday" && styles.selectedWeekOption,
            ]}
            onPress={() => saveFirstDayOfWeek("sunday")}
          >
            <Text
              style={[
                styles.weekOptionText,
                firstDayOfWeek === "sunday" && styles.selectedWeekOptionText,
              ]}
            >
              Sunday
            </Text>
          </Pressable>
        </View>
      </View>
      <Pressable style={styles.option} onPress={exportTransactions}>
        <View style={styles.optionIcon}>
          <Ionicons name="download-outline" size={22} color={colors.primary} />
        </View>

        <Text style={styles.optionText}>Export transactions (CSV)</Text>

        <Ionicons name="chevron-forward" size={20} color={colors.text2} />
      </Pressable>

      <Pressable
        style={styles.option}
        onPress={() => router.push("/categories")}
      >
        <View style={styles.optionIcon}>
          <Ionicons name="pricetags-outline" size={22} color={colors.primary} />
        </View>

        <Text style={styles.optionText}>Categories</Text>

        <Ionicons name="chevron-forward" size={20} color={colors.text2} />
      </Pressable>

      <Pressable
        style={styles.option}
        onPress={() =>
          Linking.openURL("https://github.com/nzekahb-arch/expense-tracker")
        }
      >
        <View style={styles.optionIcon}>
          <Ionicons
            name="information-circle-outline"
            size={22}
            color={colors.primary}
          />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.optionText}>About Expense Tracker</Text>
          <Text style={styles.aboutVersion}>Version 1.0.0</Text>
        </View>

        <Ionicons name="chevron-forward" size={20} color={colors.text2} />
      </Pressable>
      <Pressable style={styles.option} onPress={handleResetData}>
        <View style={styles.optionIcon}>
          <Ionicons name="trash-outline" size={22} color={colors.expense} />
        </View>

        <Text style={[styles.optionText, { color: colors.expense }]}>
          Reset data
        </Text>

        <Ionicons name="chevron-forward" size={20} color={colors.text2} />
      </Pressable>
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
  option: {
    marginHorizontal: spacing.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  optionIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    justifyContent: "center",
    alignItems: "center",
  },
  optionText: {
    ...typography.label,
    color: colors.ink,
    flex: 1,
  },
  profileCard: {
    backgroundColor: colors.surface,
    marginHorizontal: spacing.lg,
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionTitle: {
    ...typography.h2,
    color: colors.ink,
    marginBottom: spacing.md,
  },
  nameInput: {
    height: 50,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    color: colors.ink,
    ...typography.body,
  },
  saveButton: {
    backgroundColor: colors.primary,
    padding: spacing.md,
    borderRadius: radius.md,
    alignItems: "center",
    marginTop: spacing.md,
  },
  saveButtonText: {
    ...typography.label,
    color: colors.surface,
  },
  weekSelector: {
    flexDirection: "row",
    backgroundColor: colors.muted,
    borderRadius: radius.md,
    padding: spacing.xs,
  },
  weekOption: {
    flex: 1,
    alignItems: "center",
    padding: spacing.md,
    borderRadius: radius.sm,
  },
  selectedWeekOption: {
    backgroundColor: colors.primary,
  },
  weekOptionText: {
    ...typography.label,
    color: colors.text2,
  },
  selectedWeekOptionText: {
    color: colors.surface,
  },
  aboutVersion: {
    ...typography.caption,
    color: colors.text2,
    marginTop: spacing.xs,
  },
});
