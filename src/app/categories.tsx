import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useState } from "react";
import { useCategories } from "../stores/categoryStore";
import { colors, radius, spacing, typography } from "../theme";

const categoryIcons = [
  "fast-food-outline",
  "car-outline",
  "bag-handle-outline",
  "receipt-outline",
  "medkit-outline",
  "film-outline",
  "school-outline",
  "cash-outline",
  "laptop-outline",
  "gift-outline",
  "ellipsis-horizontal",
] as const;

const categoryColors = [
  "#F97316",
  "#3B82F6",
  "#EC4899",
  "#8B5CF6",
  "#06B6D4",
  "#EAB308",
  "#6366F1",
  "#16A34A",
  "#0EA5E9",
  "#F43F5E",
  "#64748B",
];

export default function CategoriesScreen() {
  const router = useRouter();
  const categories = useCategories((state) => state.items);

  const addCategory = useCategories((state) => state.add);
  const editCategory = useCategories((state) => state.edit);
  const removeCategory = useCategories((state) => state.remove);
  const getUsageCount = useCategories((state) => state.usageCount);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(
    null,
  );
  const [name, setName] = useState("");
  const [type, setType] = useState<"expense" | "income">("expense");

  const [selectedIcon, setSelectedIcon] = useState("");
  const [selectedColor, setSelectedColor] = useState("#F97316");
  const [nameError, setNameError] = useState("");

  const handleAddCategory = () => {
    const trimmedName = name.trim();

    if (trimmedName.length < 2 || trimmedName.length > 20) {
      setNameError("Category name must be 2–20 characters");
      return;
    }

    const alreadyExists = categories.some(
      (category) =>
        category.id !== editingCategoryId &&
        category.type === type &&
        category.name.trim().toLowerCase() === trimmedName.toLowerCase(),
    );

    if (alreadyExists) {
      setNameError("A category with this name already exists");
      return;
    }

    if (!selectedIcon) {
      setNameError("Choose an icon");
      return;
    }

    if (editingCategoryId) {
      const existingCategory = categories.find(
        (item) => item.id === editingCategoryId,
      );

      if (!existingCategory) return;

      const usage = getUsageCount(existingCategory.id);

      if (existingCategory.type !== type && usage > 0) {
        setNameError("Used by transactions; type can’t change");
        return;
      }

      editCategory({
        ...existingCategory,
        name: trimmedName,
        type,
        icon: selectedIcon,
        color: selectedColor,
      });
    } else {
      addCategory({
        name: trimmedName,
        type,
        icon: selectedIcon,
        color: selectedColor,
        isDefault: 0,
      });
    }

    setName("");
    setType("expense");
    setSelectedIcon("");
    setSelectedColor("#F97316");
    setNameError("");
    setEditingCategoryId(null);
    setModalVisible(false);
  };

  const openEditCategory = (category: (typeof categories)[number]) => {
    setEditingCategoryId(category.id);
    setName(category.name);
    setType(category.type);
    setSelectedIcon(category.icon);
    setSelectedColor(category.color);
    setNameError("");
    setModalVisible(true);
  };

  const handleDeleteCategory = (category: (typeof categories)[number]) => {
    if (category.id === "other-expense" || category.id === "other-income") {
      Alert.alert(
        "Cannot delete category",
        "The Other category cannot be deleted.",
      );
      return;
    }

    const usage = getUsageCount(category.id);

    if (usage > 0) {
      Alert.alert(
        "Cannot delete category",
        `Used by ${usage} transactions. Move or delete them first.`,
      );
      return;
    }

    Alert.alert(
      "Delete category?",
      `Are you sure you want to delete ${category.name}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => removeCategory(category.id),
        },
      ],
    );
  };

  const expenseCategories = categories
    .filter((item) => item.type === "expense")
    .sort((a, b) => a.name.localeCompare(b.name));

  const incomeCategories = categories
    .filter((item) => item.type === "income")
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color={colors.ink} />
        </Pressable>

        <Text style={styles.title}>Categories</Text>
      </View>

      <Pressable style={styles.addButton} onPress={() => setModalVisible(true)}>
        <Ionicons name="add" size={22} color={colors.surface} />
        <Text style={styles.addButtonText}>Add category</Text>
      </Pressable>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.sectionTitle}>Expense</Text>

        <View style={styles.categoryCard}>
          {expenseCategories.map((category) => (
            <View key={category.id} style={styles.categoryRow}>
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: colors.muted },
                ]}
              >
                <Ionicons
                  name={category.icon as keyof typeof Ionicons.glyphMap}
                  size={22}
                  color={category.color}
                />
              </View>

              <Text style={styles.categoryName}>{category.name}</Text>
              <Pressable
                style={styles.actionButton}
                onPress={() => openEditCategory(category)}
              >
                <Ionicons
                  name="create-outline"
                  size={20}
                  color={colors.primary}
                />
              </Pressable>

              <Pressable
                style={styles.actionButton}
                onPress={() => handleDeleteCategory(category)}
              >
                <Ionicons
                  name="trash-outline"
                  size={20}
                  color={colors.expense}
                />
              </Pressable>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Income</Text>

        <View style={styles.categoryCard}>
          {incomeCategories.map((category) => (
            <View key={category.id} style={styles.categoryRow}>
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: colors.muted },
                ]}
              >
                <Ionicons
                  name={category.icon as keyof typeof Ionicons.glyphMap}
                  size={22}
                  color={category.color}
                />
              </View>

              <Text style={styles.categoryName}>{category.name}</Text>
              <Pressable
                style={styles.actionButton}
                onPress={() => openEditCategory(category)}
              >
                <Ionicons
                  name="create-outline"
                  size={20}
                  color={colors.primary}
                />
              </Pressable>
              <Pressable
                style={styles.actionButton}
                onPress={() => handleDeleteCategory(category)}
              >
                <Ionicons
                  name="trash-outline"
                  size={20}
                  color={colors.expense}
                />
              </Pressable>
            </View>
          ))}
        </View>
      </ScrollView>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {editingCategoryId ? "Edit category" : "Add category"}
            </Text>

            <Text style={styles.pickerLabel}>Category name</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter category name"
              placeholderTextColor={colors.text3}
              value={name}
              onChangeText={(value) => {
                setName(value);
                setNameError("");
              }}
              maxLength={20}
            />

            <Text style={styles.pickerLabel}>Category type</Text>

            <View style={styles.typeSelector}>
              {(["expense", "income"] as const).map((item) => (
                <Pressable
                  key={item}
                  style={[
                    styles.typeOption,
                    type === item && styles.selectedTypeOption,
                  ]}
                  onPress={() => setType(item)}
                >
                  <Text
                    style={[
                      styles.typeText,
                      type === item && styles.selectedTypeText,
                    ]}
                  >
                    {item === "expense" ? "Expense" : "Income"}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Text style={styles.pickerLabel}>Choose an icon</Text>

            <View style={styles.iconGrid}>
              {categoryIcons.map((icon) => (
                <Pressable
                  key={icon}
                  style={[
                    styles.iconOption,
                    selectedIcon === icon && styles.selectedIconOption,
                  ]}
                  onPress={() => {
                    setSelectedIcon(icon);
                    setNameError("");
                  }}
                >
                  <Ionicons name={icon} size={24} color={selectedColor} />
                </Pressable>
              ))}
            </View>

            <Text style={styles.pickerLabel}>Choose a colour</Text>

            <View style={styles.colorGrid}>
              {categoryColors.map((color) => (
                <Pressable
                  key={color}
                  onPress={() => setSelectedColor(color)}
                  style={[
                    styles.colorOption,
                    { backgroundColor: color },
                    selectedColor === color && styles.selectedColorOption,
                  ]}
                />
              ))}
            </View>

            {!!nameError && <Text style={styles.errorText}>{nameError}</Text>}

            <Pressable style={styles.saveButton} onPress={handleAddCategory}>
              <Text style={styles.saveButtonText}>
                {editingCategoryId ? "Update category" : "Save category"}
              </Text>
            </Pressable>

            <Pressable onPress={() => setModalVisible(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    ...typography.h1,
    color: colors.ink,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  sectionTitle: {
    ...typography.h2,
    color: colors.ink,
    marginBottom: spacing.md,
    marginTop: spacing.lg,
  },
  categoryCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
  },
  categoryRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.md,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  categoryName: {
    ...typography.body,
    color: colors.ink,
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary,
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    gap: spacing.sm,
  },
  addButtonText: {
    ...typography.label,
    color: colors.surface,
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
    marginBottom: spacing.md,
  },
  pickerLabel: {
    ...typography.label,
    color: colors.ink,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    color: colors.ink,
    ...typography.body,
  },
  typeSelector: {
    flexDirection: "row",
    backgroundColor: colors.muted,
    borderRadius: radius.md,
    padding: spacing.xs,
  },
  typeOption: {
    flex: 1,
    alignItems: "center",
    padding: spacing.md,
    borderRadius: radius.sm,
  },
  selectedTypeOption: {
    backgroundColor: colors.primary,
  },
  typeText: {
    ...typography.label,
    color: colors.text2,
  },
  selectedTypeText: {
    color: colors.surface,
  },
  iconGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
  iconOption: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.muted,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  selectedIconOption: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  colorGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
  },
  colorOption: {
    width: 30,
    height: 30,
    borderRadius: radius.full,
  },
  selectedColorOption: {
    borderWidth: 3,
    borderColor: colors.ink,
  },
  errorText: {
    ...typography.caption,
    color: colors.expense,
    marginTop: spacing.sm,
  },
  saveButton: {
    backgroundColor: colors.primary,
    padding: spacing.md,
    borderRadius: radius.md,
    alignItems: "center",
    marginTop: spacing.lg,
  },
  saveButtonText: {
    ...typography.label,
    color: colors.surface,
  },
  cancelText: {
    ...typography.label,
    color: colors.primary,
    textAlign: "center",
    marginTop: spacing.md,
    padding: spacing.sm,
  },
  actionButton: {
    padding: spacing.sm,
    marginLeft: "auto",
  },
});
