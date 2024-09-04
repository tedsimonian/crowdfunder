// src/providers/wizard-store-provider.tsx
"use client";

import { type ReactNode, createContext, useRef, useContext } from "react";
import { useStore } from "zustand";

import { type WizardStore, createWizardStore } from "./wizard-store";

export type WizardStoreApi<T> = ReturnType<typeof createWizardStore<T>>;

export const WizardStoreContext = createContext<
  WizardStoreApi<unknown> | undefined
>(undefined);

export interface WizardStoreProviderProps<T> {
  store: T;
  onSubmit?: () => void;
  onCancel?: () => void;
  children: ReactNode;
}

export const WizardStoreProvider = <T,>({
  store,
  onSubmit,
  onCancel,
  children,
}: WizardStoreProviderProps<T>) => {
  const storeRef = useRef<WizardStoreApi<T>>();
  if (!storeRef.current) {
    storeRef.current = createWizardStore({
      store,
      onSubmit,
      onCancel,
    });
  }
  return (
    <WizardStoreContext.Provider
      value={storeRef.current as WizardStoreApi<unknown>}
    >
      {children}
    </WizardStoreContext.Provider>
  );
};

export const useWizardStore = <T,>(
  selector: (store: WizardStore<T>) => T,
): T => {
  const wizardStoreContext = useContext(WizardStoreContext);

  if (!wizardStoreContext) {
    throw new Error(`useWizardStore must be used within WizardStoreProvider`);
  }

  return useStore(wizardStoreContext as WizardStoreApi<T>, selector);
};
