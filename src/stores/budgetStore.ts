import * as Crypto from "expo-crypto";
import { create } from "zustand";
import {
  BudgetRecord,
  budgetRepository,
} from "../db/repositories/budgetRepository";

type NewBudget = Omit<BudgetRecord, "id">;

type BudgetState = {
  items: BudgetRecord[];
  loading: boolean;
  load: (month: string) => void;
  add: (budget: NewBudget) => void;
  edit: (budget: BudgetRecord) => void;
  remove: (id: string) => void;
  clearAll: () => void;
};

export const useBudgets = create<BudgetState>((set, get) => ({
  items: [],
  loading: false,

  load: (month) => {
    set({ loading: true });

    try {
      const items = budgetRepository.getForMonth(month);
      set({ items });
    } finally {
      set({ loading: false });
    }
  },

  add: (budget) => {
    const existingBudget = get().items.find(
      (item) =>
        item.month === budget.month && item.categoryId === budget.categoryId,
    );

    const savedBudget: BudgetRecord = {
      ...budget,
      id: existingBudget?.id ?? Crypto.randomUUID(),
    };

    budgetRepository.upsert(savedBudget);

    set((state) => ({
      items: [
        ...state.items.filter(
          (item) =>
            !(
              item.month === savedBudget.month &&
              item.categoryId === savedBudget.categoryId
            ),
        ),
        savedBudget,
      ],
    }));
  },

  edit: (budget) => {
    budgetRepository.upsert(budget);

    set((state) => ({
      items: state.items.map((item) => (item.id === budget.id ? budget : item)),
    }));
  },

  remove: (id) => {
    budgetRepository.delete(id);

    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    }));
  },

  clearAll: () => {
    budgetRepository.deleteAll();
    set({ items: [] });
  },
}));
