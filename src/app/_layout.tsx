import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { initDb } from "../db/database";
import { useBudgets } from "../stores/budgetStore";
import { useCategories } from "../stores/categoryStore";
import { useSettings } from "../stores/settingsStore";
import { useTransactions } from "../stores/transactionStore";
import { colors, spacing, typography } from "../theme";

export default function RootLayout() {
  const [dbReady, setDbReady] = useState(false);
  const [dbError, setDbError] = useState(false);

  const loadTransactions = useTransactions((state) => state.load);
  const loadCategories = useCategories((state) => state.load);
  const loadBudgets = useBudgets((state) => state.load);
  const loadSettings = useSettings((state) => state.load);

  useEffect(() => {
    try {
      initDb();

      loadTransactions();
      loadCategories();

      const currentMonth = new Date().toISOString().slice(0, 7);
      loadBudgets(currentMonth);
      loadSettings();

      setDbReady(true);
    } catch (error) {
      console.error("Database initialization failed:", error);
      setDbError(true);
    }
  }, []);

  if (dbError) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>
          Unable to initialize the database. Please restart the app.
        </Text>
      </View>
    );
  }

  if (!dbReady) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />

      <Stack.Screen
        name="transaction/new"
        options={{
          presentation: "modal",
          animation: "slide_from_bottom",
        }}
      />
    </Stack>
  );
}

const styles = StyleSheet.create({
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.lg,
    backgroundColor: colors.bg,
  },
  errorText: {
    ...typography.body,
    color: colors.expense,
    textAlign: "center",
  },
});
