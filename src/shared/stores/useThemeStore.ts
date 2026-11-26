import { create } from 'zustand';

export type ColorMode = 'light' | 'dark' | 'system';

const STORAGE_KEY = 'app:color-mode';

function readStored(): ColorMode {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored === 'light' || stored === 'dark' || stored === 'system' ? stored : 'system';
}

interface ThemeState {
  mode: ColorMode;
  setMode: (mode: ColorMode) => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  mode: readStored(),
  setMode: (mode) => {
    window.localStorage.setItem(STORAGE_KEY, mode);
    set({ mode });
  },
}));