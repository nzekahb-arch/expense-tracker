import { colors, radius, spacing, typography } from "@/theme";
import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCategories } from "../../stores/categoryStore";
import { transactionSchema, type FormValues } from "./validation";

type TransactionFormProps = {
  onSave: (values: FormValues) => void;
  initialValues?: Partial<FormValues>;
  buttonLabel?: string;
};

export default function TransactionForm({
  onSave,
  initialValues,
  buttonLabel = "Save transaction",
}: TransactionFormProps) {
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(transactionSchema),
    mode: "onTouched",
    defaultValues: {
      type: initialValues?.type ?? "expense",
      amount: initialValues?.amount ?? "",
      title: initialValues?.title ?? "",
      categoryId: initialValues?.categoryId ?? "",
      date: initialValues?.date ?? new Date(),
      note: initialValues?.note ?? "",
    },
  });

  const categories = useCategories((state) => state.items);

  const [type, setType] = useState<"expense" | "income">(
    initialValues?.type ?? "expense",
  );
  const [category, setCategory] = useState(
    categories.find((item) => item.id === initialValues?.categoryId)?.name ??
      "",
  );
  const [categoryModalVisible, setCategoryModalVisible] = useState(false);
  const [date, setDate] = useState(initialValues?.date ?? new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const filteredCategories = categories.filter((item) => item.type === type);
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.label}>Type</Text>

        <View style={styles.segmentContainer}>
          <Pressable
            style={[
              styles.segment,
              type === "expense" && styles.selectedSegment,
            ]}
            onPress={() => {
              setType("expense");
              setValue("type", "expense");
              setCategory("");
              setValue("categoryId", "");
            }}
          >
            <Text
              style={[
                styles.segmentText,
                type === "expense" && styles.selectedText,
              ]}
            >
              Expense
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.segment,
              type === "income" && styles.selectedSegment,
            ]}
            onPress={() => {
              setType("income");
              setValue("type", "income");
              setCategory("");
              setValue("categoryId", "");
            }}
          >
            <Text
              style={[
                styles.segmentText,
                type === "income" && styles.selectedText,
              ]}
            >
              Income
            </Text>
          </Pressable>
        </View>

        <Text style={styles.label}>Amount</Text>
        <Controller
          control={control}
          name="amount"
          render={({ field: { value, onChange, onBlur } }) => (
            <TextInput
              style={styles.input}
              placeholder="Enter amount"
              placeholderTextColor={colors.text3}
              keyboardType="number-pad"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
            />
          )}
        />
        {errors.amount && (
          <Text style={styles.errorText}>{errors.amount.message}</Text>
        )}

        <Text style={styles.label}>Title</Text>
        <Controller
          control={control}
          name="title"
          render={({ field: { value, onChange, onBlur } }) => (
            <TextInput
              style={styles.input}
              placeholder="What was this transaction for?"
              placeholderTextColor={colors.text3}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              maxLength={40}
            />
          )}
        />
        {errors.title && (
          <Text style={styles.errorText}>{errors.title.message}</Text>
        )}

        <Text style={styles.label}>Category</Text>

        <Pressable
          style={[styles.input, styles.categoryField]}
          onPress={() => setCategoryModalVisible(true)}
        >
          <Text style={{ color: category ? colors.ink : colors.text3 }}>
            {category || "Select a category"}
          </Text>

          <Ionicons name="chevron-down" size={20} color={colors.text2} />
        </Pressable>

        {errors.categoryId && (
          <Text style={styles.errorText}>{errors.categoryId.message}</Text>
        )}

        <Modal
          visible={categoryModalVisible}
          transparent
          animationType="slide"
          onRequestClose={() => setCategoryModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Select category</Text>

              <View style={styles.categoryGrid}>
                {filteredCategories.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    style={styles.categoryOption}
                    onPress={() => {
                      setCategory(item.name);
                      setValue("categoryId", item.id);
                      setCategoryModalVisible(false);
                    }}
                  >
                    <Ionicons
                      name={item.icon as keyof typeof Ionicons.glyphMap}
                      size={28}
                      color={item.color}
                    />
                    <Text style={styles.categoryName}>{item.name}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Pressable onPress={() => setCategoryModalVisible(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>
            </View>
          </View>
        </Modal>

        <Text style={styles.label}>Date</Text>

        <Pressable
          style={[styles.input, styles.categoryField]}
          onPress={() => setShowDatePicker(true)}
        >
          <Text style={{ color: colors.ink }}>
            {date.toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </Text>

          <Ionicons name="calendar-outline" size={20} color={colors.text2} />
        </Pressable>

        {errors.date && (
          <Text style={styles.errorText}>{errors.date.message}</Text>
        )}

        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display="default"
            maximumDate={new Date()}
            onChange={(_event, selectedDate) => {
              setShowDatePicker(false);

              if (selectedDate) {
                setDate(selectedDate);
                setValue("date", selectedDate);
              }
            }}
          />
        )}

        <Text style={styles.label}>Note (optional)</Text>

        <Controller
          control={control}
          name="note"
          render={({ field }) => (
            <TextInput
              style={[styles.input, styles.noteInput]}
              placeholder="Add a note about this transaction"
              placeholderTextColor={colors.text3}
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              maxLength={120}
              multiline
            />
          )}
        />

        <Text style={styles.characterCount}>{watch("note").length}/120</Text>

        <Pressable
          style={styles.saveButton}
          onPress={() => {
            handleSubmit(onSave)();
          }}
        >
          <Text style={styles.saveButtonText}>{buttonLabel}</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  container: {
    flexGrow: 1,
    backgroundColor: colors.bg,
    padding: spacing.lg,
  },
  label: {
    ...typography.label,
    color: colors.ink,
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  segmentContainer: {
    flexDirection: "row",
    backgroundColor: colors.muted,
    borderRadius: radius.md,
    padding: spacing.xs,
  },
  segment: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.md,
    borderRadius: radius.sm,
  },
  selectedSegment: {
    backgroundColor: colors.primary,
  },
  segmentText: {
    ...typography.label,
    color: colors.text2,
  },
  selectedText: {
    color: colors.surface,
  },
  input: {
    height: 52,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    ...typography.body,
    color: colors.ink,
  },
  errorText: {
    ...typography.caption,
    color: colors.expense,
    marginTop: spacing.xs,
  },

  categoryField: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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
    marginBottom: spacing.lg,
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
  },
  categoryOption: {
    width: "30%",
    padding: spacing.md,
    backgroundColor: colors.muted,
    borderRadius: radius.md,
    alignItems: "center",
  },
  categoryName: {
    ...typography.bodySm,
    color: colors.ink,
  },
  cancelText: {
    ...typography.label,
    color: colors.primary,
    textAlign: "center",
    marginTop: spacing.xl,
    padding: spacing.sm,
  },
  noteInput: {
    height: 100,
    textAlignVertical: "top",
    paddingTop: spacing.md,
  },
  characterCount: {
    ...typography.caption,
    color: colors.text2,
    textAlign: "right",
    marginTop: spacing.xs,
  },
  saveButton: {
    height: 52,
    backgroundColor: colors.primary,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.xl,
    marginBottom: spacing.xl,
  },
  saveButtonText: {
    ...typography.label,
    color: colors.surface,
  },
});
