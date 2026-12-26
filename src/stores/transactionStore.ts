import * as Crypto from "expo-crypto";
import { create } from "zustand";
import {
  TransactionRecord,
  transactionRepository,
} from "../db/repositories/transactionRepository";

type NewTransaction = Omit<TransactionRecord, "id">;

type TransactionState = {
  items: TransactionRecord[];
  loading: boolean;
  load: () => void;
  add: (transaction: NewTransaction) => void;
  edit: (transaction: TransactionRecord) => void;
  remove: (id: string) => void;
  clearAll: () => void;
};

export const useTransactions = create<TransactionState>((set) => ({
  items: [],
  loading: false,

  load: () => {
    set({ loading: true });

    try {
      const items = transactionRepository.getAll();
      set({ items });
    } finally {
      set({ loading: false });
    }
  },

  add: (transaction) => {
    const newTransaction: TransactionRecord = {
      ...transaction,
      id: Crypto.randomUUID(),
    };

    // Save to database before updating Zustand.
    transactionRepository.insert(newTransaction);

    set((state) => ({
      items: [newTransaction, ...state.items],
    }));
  },

  edit: (transaction) => {
    transactionRepository.update(transaction);

    set((state) => ({
      items: state.items.map((item) =>
        item.id === transaction.id ? transaction : item,
      ),
    }));
  },

  remove: (id) => {
    transactionRepository.delete(id);

    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    }));
  },
  clearAll: () => {
    transactionRepository.deleteAll();
    set({ items: [] });
  },
}));
