import { create } from "zustand";
import { validateDisplayName } from "../utils/validateSettings";

const STORAGE_KEY = "taskpulse.displayName";
export const DEFAULT_DISPLAY_NAME = "SithijaGeorge";

function readDisplayName(): string {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved || validateDisplayName(saved)) return DEFAULT_DISPLAY_NAME;
    return saved.trim();
  } catch {
    return DEFAULT_DISPLAY_NAME;
  }
}

type SettingsState = {
  displayName: string;
  setDisplayName: (name: string) => void;
};

export const useSettingsStore = create<SettingsState>((set) => ({
  displayName: readDisplayName(),
  setDisplayName: (name) => {
    const trimmed = name.trim();
    localStorage.setItem(STORAGE_KEY, trimmed);
    set({ displayName: trimmed });
  },
}));
