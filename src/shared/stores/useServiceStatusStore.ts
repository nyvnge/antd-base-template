import { create } from "zustand";

interface ServiceStatusState {
  /** True once the API stops answering; the router then shows the 503 page. */
  readonly isDown: boolean;
  readonly markDown: () => void;
  readonly markUp: () => void;
}

export const useServiceStatusStore = create<ServiceStatusState>()((set) => ({
  isDown: false,
  markDown: () => set({ isDown: true }),
  markUp: () => set({ isDown: false }),
}));
