import {
  type Context,
  createContext,
  type Dispatch,
  type SetStateAction,
  useContext,
} from "react";

export type ContextProps<T> = {
  store: T;
  updateStore: Dispatch<SetStateAction<T>>;
  activePageIndex: number;
  animatingStep: number;
  animationDirection: "forward" | "backward";
  isAnimating: boolean;
  numOfSteps: number;
  submitting?: boolean;
  setNumOfSteps: (newStep: number) => void;
  handleBack: () => void;
  handleNext: () => void;
};

// We initialize them without default values, to make that happen, we
// apply the Partial helper type.
export const WizardContext = createContext({});

// Validate the context otherwise throw error
export const useWizard = <T>() => {
  const context = useContext<ContextProps<T>>(
    WizardContext as unknown as Context<ContextProps<T>>,
  );

  if (!context) {
    const errorText = "The component cannot be rendered outside of the Wizard";
    throw new Error(errorText);
  }

  return context;
};

export default useWizard;
