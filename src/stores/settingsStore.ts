import { create } from "zustand";
import { settingsRepository } from "../db/repositories/settingsRepository";

type SettingsState = {
  name: string;
  firstDayOfWeek: "monday" | "sunday";
  load: () => void;
  setName: (name: string) => void;
  setFirstDayOfWeek: (day: "monday" | "sunday") => void;
};

export const useSettings = create<SettingsState>((set) => ({
  name: "Bonaventure",
  firstDayOfWeek: "monday",

  load: () => {
    const name = settingsRepository.get("name");
    const firstDay = settingsRepository.get("firstDayOfWeek");

    set({
      name: name ?? "Bonaventure",
      firstDayOfWeek: firstDay === "sunday" ? "sunday" : "monday",
    });
  },

  setName: (name) => {
    settingsRepository.set("name", name);
    set({ name });
  },

  setFirstDayOfWeek: (day) => {
    settingsRepository.set("firstDayOfWeek", day);
    set({ firstDayOfWeek: day });
  },
}));
