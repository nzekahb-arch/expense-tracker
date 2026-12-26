
import * as Crypto from "expo-crypto";
import { create } from "zustand";
import {
  CategoryRecord,
  categoryRepository,
} from "../db/repositories/categoryRepository";

type NewCategory = Omit<CategoryRecord, "id">;

type CategoryState = {
  items: CategoryRecord[];
  loading: boolean;
  load: () => void;
  add: (category: NewCategory) => void;
  edit: (category: CategoryRecord) => void;
  remove: (id: string) => void;
  usageCount: (id: string) => number;
};

export const useCategories = create<CategoryState>((set) => ({
  items: [],
  loading: false,

  load: () => {
    set({ loading: true });

    try {
      const items = categoryRepository.getAll();
      set({ items });
    } finally {
      set({ loading: false });
    }
  },

  add: (category) => {
    const newCategory: CategoryRecord = {
      ...category,
      id: Crypto.randomUUID(),
    };

    categoryRepository.insert(newCategory);

    set((state) => ({
      items: [...state.items, newCategory].sort((a, b) =>
        a.name.localeCompare(b.name)
      ),
    }));
  },

  edit: (category) => {
    categoryRepository.update(category);

    set((state) => ({
      items: state.items.map((item) =>
        item.id === category.id ? category : item
      ),
    }));
  },

  remove: (id) => {
    categoryRepository.delete(id);

    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    }));
  },
  usageCount: (id) => {
  return categoryRepository.usageCount(id);
},
  
}));
