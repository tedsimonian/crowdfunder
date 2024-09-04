import React from "react";
import { useWizardStore } from "./wizard-store-provider";

export type Step = {
  id: number;
  counterText: string;
  label: string;
};

type StepProps = {
  step: Step;
  steps: number;
  activeStep: number;
};

type StepperProps = {
  steps: Array<Step>;
};

const Step = (props: StepProps) => {
  const { step, steps, activeStep } = props;

  const currentStep = step.id;

  let innerContent = <></>;

  console.log("activeStep", activeStep);
  console.log("currentStep", currentStep);

  if (activeStep > currentStep) {
    innerContent = (
      <a href="#" className="group flex w-full items-center">
        <span className="flex items-center px-6 py-4 text-sm font-medium">
          <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-indigo-600 group-hover:bg-indigo-800">
            <i
              className="fa-solid fa-check h-auto w-6 text-center text-lg text-white lg:text-xl"
              aria-hidden="true"
            />
          </span>
          <span className="ml-4 text-sm font-medium text-gray-900">
            {step.label}
          </span>
        </span>
      </a>
    );
  } else if (activeStep === currentStep) {
    innerContent = (
      <a
        href="#"
        className="flex items-center px-6 py-4 text-sm font-medium"
        aria-current="step"
      >
        <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border-2 border-indigo-600">
          <span className="text-indigo-600">{step.counterText}</span>
        </span>
        <span className="ml-4 text-sm font-medium text-indigo-600">
          {step.label}
        </span>
      </a>
    );
  } else {
    innerContent = (
      <a href="#" className="group flex items-center">
        <span className="flex items-center px-6 py-4 text-sm font-medium">
          <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border-2 border-gray-300 group-hover:border-gray-400">
            <span className="text-gray-500 group-hover:text-gray-900">
              {step.counterText}
            </span>
          </span>
          <span className="ml-4 text-sm font-medium text-gray-500 group-hover:text-gray-900">
            {step.label}
          </span>
        </span>
      </a>
    );
  }

  return (
    <li key={step.id} className="relative md:flex md:flex-1">
      {innerContent}
      {currentStep !== steps && (
        <>
          {/* Arrow separator for lg screens and up */}
          <div
            className="absolute right-0 top-0 hidden h-full w-5 md:block"
            aria-hidden="true"
          >
            <svg
              className="h-full w-full text-gray-300"
              viewBox="0 0 22 80"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M0 -2L20 40L0 82"
                vectorEffect="non-scaling-stroke"
                stroke="currentcolor"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </>
      )}
    </li>
  );
};

const Stepper = (props: StepperProps) => {
  const { steps } = props;
  const activePageIndex: number = useWizardStore(
    (state) => state.activePageIndex,
  );

  return (
    <nav aria-label="Stepper">
      <ol
        role="list"
        className="divide-y divide-gray-300 rounded-md border border-gray-300 md:flex md:divide-y-0"
      >
        {steps.map((step) => (
          <Step
            key={step.id}
            step={step}
            steps={steps.length}
            activeStep={activePageIndex}
          />
        ))}
      </ol>
    </nav>
  );
};

export default Stepper;
