// src/stores/counter-store.ts
import { createStore } from "zustand";

type State<T> = {
  store: T;
  activePageIndex: number;
  submitting: boolean;
  steps: number;
  handleBack: () => void;
  handleNext: () => void;
  onCancel?: () => void;
  onSubmit?: () => void;
};

type Action<T> = {
  updateStore: (newStore: State<T>["store"]) => void;
  updateActivePageIndex: (
    newActivePageIndex: State<T>["activePageIndex"],
  ) => void;
  updateSteps: (newStep: State<T>["steps"]) => void;
  updateOnCancel: (newOnCancel: () => void) => void;
  updateOnSubmit: (newOnSubmit: () => void) => void;
};

export type WizardStore<T> = State<T> & Action<T>;

export const createWizardStore = <T>({
  store,
  onSubmit,
  onCancel,
}: {
  store?: State<T>["store"];
  onSubmit?: () => void;
  onCancel?: () => void;
}) => {
  return createStore<WizardStore<T>>()((set, get) => ({
    store: store ?? ({} as T),
    activePageIndex: 0,
    submitting: false,
    steps: 0,
    onCancel,
    onSubmit,
    handleBack: () => {
      const { activePageIndex } = get();
      if (activePageIndex === 0) {
        get().onCancel?.();
      } else {
        set({ activePageIndex: activePageIndex - 1 });
      }
    },
    handleNext: () => {
      const { activePageIndex, steps } = get();
      if (activePageIndex < steps - 1) {
        set({ activePageIndex: activePageIndex + 1 });
      } else {
        get().onSubmit?.();
        set({ submitting: true });
        setTimeout(() => set({ submitting: false }), 500);
      }
    },

    // Actions
    updateStore: (newStore: T) => set({ store: newStore }),
    updateActivePageIndex: (newActivePageIndex: number) =>
      set({ activePageIndex: newActivePageIndex }),
    updateSteps: (newStep: number) => set({ steps: newStep }),
    updateOnCancel: (newOnCancel: () => void) => set({ onCancel: newOnCancel }),
    updateOnSubmit: (newOnSubmit: () => void) => set({ onSubmit: newOnSubmit }),
  }));
};
