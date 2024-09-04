import React from "react";

import Stepper, { type Step } from "./stepper";
import { WizardStoreProvider, useWizardStore } from "./wizard-store-provider";

type WizardProps<T> = {
  title?: string;
  steps: Step[];
  onSubmit?: () => void;
  onCancel?: () => void;
  store?: T;
  children: React.ReactNode;
};

type PagesProps = {
  children: React.ReactNode;
};

type ButtonPreviousProps = {
  onPrevious?: () => void;
};

type ButtonNextProps = {
  disabled?: boolean;
  onNext?: () => void;
};

const ButtonPrevious = ({ onPrevious }: ButtonPreviousProps) => {
  const activePageIndex: number = useWizardStore(
    (state) => state.activePageIndex,
  );
  const handleBack: () => void = useWizardStore((state) => state.handleBack);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    event.preventDefault();
    onPrevious?.();
    handleBack?.();
  };

  return (
    <button type="button" onClick={handleClick}>
      {activePageIndex !== 0 ? "Back" : "Cancel"}
    </button>
  );
};

const ButtonNext = ({ disabled, onNext }: ButtonNextProps) => {
  const activePageIndex: number = useWizardStore(
    (state) => state.activePageIndex,
  );
  const steps: number = useWizardStore((state) => state.steps);
  const handleNext: () => void = useWizardStore((state) => state.handleNext);

  if (!steps) {
    return <></>;
  }

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    event.preventDefault();
    onNext?.();
    handleNext?.();
  };

  return (
    <button onClick={handleClick} disabled={!!disabled}>
      {activePageIndex === steps - 1 ? "Submit" : "Next"}
    </button>
  );
};
const Pages = ({ children }: PagesProps) => {
  const activePageIndex: number = useWizardStore(
    (state) => state.activePageIndex,
  );
  const updateSteps: (steps: number) => void = useWizardStore(
    (state) => state.updateSteps,
  );

  const Pages = React.Children.toArray(children);
  const steps = React.Children.count(children);

  updateSteps(steps);

  const CurrentStepComponent = Pages[activePageIndex ? activePageIndex : 0];

  return <div>{CurrentStepComponent}</div>;
};

const Wizard = <T extends Record<string, unknown>>({
  title,
  steps,
  onSubmit,
  onCancel,
  store,
  children,
}: WizardProps<T>): JSX.Element => {
  return (
    <WizardStoreProvider store={store} onSubmit={onSubmit} onCancel={onCancel}>
      <div>
        {title && <h2>{title}</h2>}
        <Stepper steps={steps} />
        {children}
      </div>
    </WizardStoreProvider>
  );
};

Wizard.Pages = Pages;
Wizard.ButtonNext = ButtonNext;
Wizard.ButtonPrevious = ButtonPrevious;

export default Wizard;
