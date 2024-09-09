import { CheckIcon } from "@heroicons/react/24/outline";
import { motion, AnimatePresence } from "framer-motion";

import { useWizard } from "~/hooks/useWizard";
import { type AnimationDirection } from "./wizard";
import { cn } from "~/lib/utils";

export type Step = {
  id: number;
  counterText: string;
  label: string;
};

type StepCircleProps = {
  isActive: boolean;
  isCompleted: boolean;
  isAnimating: boolean;
  counterText: string;
  animationDirection: AnimationDirection;
};

type StepProps = {
  step: Step;
  isCompleted: boolean;
  isActive: boolean;
  isAnimating: boolean;
  animationDirection: AnimationDirection;
  isLastStep: boolean;
};

type StepperProps = {
  steps: Array<Step>;
};

const circleVariants = {
  initial: { pathLength: 0 },
  animate: { pathLength: 1, transition: { duration: 1, ease: "easeInOut" } },
};

const StepCircle = (props: StepCircleProps) => {
  const {
    isCompleted,
    isAnimating,
    counterText,
    animationDirection,
    isActive,
  } = props;

  return (
    <span className="relative flex h-10 w-10 flex-shrink-0 items-center justify-center">
      <svg className="absolute h-10 w-10" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r="48"
          fill="none"
          stroke={!isAnimating && isCompleted ? "transparent" : "currentColor"}
          strokeWidth="4"
          className="text-muted"
        />
        <AnimatePresence mode="wait">
          {isAnimating && (
            <motion.circle
              key={`circle-${animationDirection}`}
              cx="50"
              cy="50"
              r="48"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              className="text-primary"
              initial={animationDirection === "forward" ? "initial" : "animate"}
              animate={animationDirection === "forward" ? "animate" : "initial"}
              exit={animationDirection === "forward" ? "animate" : "initial"}
              variants={circleVariants}
            />
          )}
        </AnimatePresence>
      </svg>
      <AnimatePresence mode="wait">
        {isCompleted ? (
          <motion.span
            key="check"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <CheckIcon className="h-6 w-6 text-primary-foreground" />
          </motion.span>
        ) : (
          <motion.span
            key="counter"
            className={cn(
              "text-sm font-medium",
              isActive ? "text-primary" : "text-muted-foreground",
            )}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {counterText}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
};

const Step = (props: StepProps) => {
  const {
    step,
    isCompleted,
    isActive,
    isAnimating,
    animationDirection,
    isLastStep,
  } = props;

  const stepClass = isCompleted
    ? "bg-primary text-primary-foreground"
    : isActive
      ? "border-primary text-primary"
      : "border-muted text-muted-foreground";

  return (
    <li className="relative md:flex md:flex-1">
      <div className="group flex w-full items-center">
        <span className="flex items-center px-6 py-4 text-sm font-medium">
          <span
            className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full transition-colors ${stepClass}`}
          >
            <StepCircle
              isActive={isActive}
              isCompleted={isCompleted}
              isAnimating={isAnimating}
              counterText={step.counterText}
              animationDirection={animationDirection}
            />
          </span>
          <span
            className={cn(
              "ml-4 text-sm font-medium",
              isActive
                ? "text-primary"
                : isCompleted
                  ? "text-foreground"
                  : "text-muted-foreground",
            )}
          >
            {step.label}
          </span>
        </span>
      </div>
      {!isLastStep && (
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
      )}
    </li>
  );
};

const Stepper = (props: StepperProps) => {
  const { steps } = props;

  const { activePageIndex, animatingStep, animationDirection } = useWizard();

  return (
    <nav aria-label="Stepper">
      <ol
        role="list"
        className="divide-y divide-gray-300 rounded-md border border-gray-300 md:flex md:divide-y-0"
      >
        {steps.map((step) => {
          const isActive = step.id === activePageIndex;
          const isAnimating = step.id === animatingStep;
          const isLastStep = step.id === steps.length - 1;

          const isCompleted = !isAnimating && step.id < activePageIndex;

          return (
            <Step
              key={step.id}
              step={step}
              isCompleted={isCompleted}
              isActive={isActive}
              isAnimating={isAnimating}
              animationDirection={animationDirection}
              isLastStep={isLastStep}
            />
          );
        })}
      </ol>
    </nav>
  );
};

export default Stepper;
