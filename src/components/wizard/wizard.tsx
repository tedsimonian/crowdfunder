"use client";

import React, { useState, useEffect } from "react";

import Stepper, { type Step } from "./stepper";

import { type ContextProps, useWizard, WizardContext } from "~/hooks/useWizard";

type WizardProps = {
  title?: string;
  steps: Step[];
  onSubmit?: () => void;
  onCancel?: () => void;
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

const WIZARD_SUBMITTING_STATE_DELAY = 500;
export const FORM_DATA_LOCAL_STORAGE_KEY = "start-project-form-data";

const ButtonPrevious = ({ onPrevious }: ButtonPreviousProps) => {
  const { activePageIndex, handleBack } = useWizard();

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
  const { activePageIndex, handleNext, numOfSteps } = useWizard();

  if (!numOfSteps) {
    return <></>;
  }

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    event.preventDefault();
    onNext?.();
    handleNext?.();
  };

  return (
    <button onClick={handleClick} disabled={!!disabled}>
      {activePageIndex === numOfSteps - 1 ? "Submit" : "Next"}
    </button>
  );
};

const Pages = ({ children }: PagesProps) => {
  const { activePageIndex, setNumOfSteps } = useWizard();

  const pages = React.Children.toArray(children);
  const steps = React.Children.count(children);

  useEffect(() => {
    setNumOfSteps(steps);
  }, [steps, setNumOfSteps]);

  const currentStep = pages[activePageIndex ? activePageIndex : 0];

  return <div>{currentStep}</div>;
};

export type AnimationDirection = "forward" | "backward";

const Wizard = <T extends Record<string, unknown>>({
  title,
  steps,
  onSubmit,
  onCancel,
  children,
}: WizardProps): JSX.Element => {
  const [numOfSteps, setNumOfSteps] = useState<number>(0);
  const [activePageIndex, setActivePageIndex] = useState<number>(0);
  const [animatingStep, setAnimatingStep] = useState<number>(-1);
  const [animationDirection, setAnimationDirection] =
    useState<AnimationDirection>("forward");
  const [isAnimating, setIsAnimating] = useState(false);
  const [store, updateStore] = useState<T>({} as T);
  const [submitting, setSubmitting] = useState<boolean>(false);

  // TODO: Fix issue with stale data
  useEffect(() => {
    const data = localStorage.getItem(FORM_DATA_LOCAL_STORAGE_KEY);
    if (data) {
      localStorage.removeItem(FORM_DATA_LOCAL_STORAGE_KEY);
      updateStore(JSON.parse(data) as T);
    }
  }, []);

  useEffect(() => {
    if (animatingStep !== -1) {
      setIsAnimating(true);
      const timer = setTimeout(() => {
        setIsAnimating(false);
        setAnimatingStep(-1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [animatingStep]);

  const handleNext = () => {
    setAnimationDirection("forward");
    if (activePageIndex === numOfSteps - 1) {
      onSubmit?.();
      setSubmitting(true);
      setTimeout(() => {
        setSubmitting(false);
      }, WIZARD_SUBMITTING_STATE_DELAY);
    } else {
      setActivePageIndex(activePageIndex + 1);
      setAnimatingStep(activePageIndex);
    }
  };

  const handleBack = () => {
    setAnimationDirection("backward");
    if (activePageIndex === 0) {
      onCancel?.();
    } else {
      setActivePageIndex(activePageIndex - 1);
      setAnimatingStep(activePageIndex - 1);
    }
  };

  const context = {
    activePageIndex,
    numOfSteps,
    animatingStep,
    animationDirection,
    isAnimating,
    store,
    submitting,
    updateStore,
    setNumOfSteps,
    handleNext,
    handleBack,
  } satisfies ContextProps<T>;

  return (
    <WizardContext.Provider value={context}>
      <div>
        {title && <h2>{title}</h2>}
        <Stepper steps={steps} />
        {children}
      </div>
    </WizardContext.Provider>
  );
};

Wizard.Pages = Pages;
Wizard.ButtonNext = ButtonNext;
Wizard.ButtonPrevious = ButtonPrevious;

export default Wizard;
