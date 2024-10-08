import { CheckCircle, Circle } from "lucide-react";

import { useProjectStoreContext } from "~/app/(private-pages)/dashboard/_hooks/use-project-store-context";

interface ProgressTrackerProps {
  steps: { name: string }[];
  currentStep: number;
}

const ProgressTracker = ({ steps, currentStep }: ProgressTrackerProps) => {
  const project = useProjectStoreContext((state) => state.project);
  const { progress, projectStatus } = project;

  return (
    <div className="flex items-center justify-between">
      {steps.map((step, index) => (
        <div key={step.name} className="flex flex-col items-center">
          <div className="relative">
            {progress[step.name.toLowerCase() as keyof typeof progress] ===
            100 ? (
              <CheckCircle className="h-10 w-10 text-green-500" />
            ) : (
              <Circle className="h-10 w-10 text-gray-300" />
            )}
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                clipPath: `circle(${progress[step.name.toLowerCase() as keyof typeof progress]}% at 50% 50%)`,
              }}
            >
              <Circle className="h-10 w-10 text-blue-500" />
            </div>
          </div>
          <span
            className={`mt-2 text-sm ${index === currentStep ? "font-bold" : ""}`}
          >
            {step.name}
          </span>
        </div>
      ))}
      {projectStatus === "SUBMITTED" && (
        <div className="text-yellow-500">
          Application submitted. Please wait 1-3 business days.
        </div>
      )}
      {projectStatus === "APPROVED" && (
        <div className="text-green-500">
          Your project has been approved! You can now launch it.
        </div>
      )}
    </div>
  );
};

export default ProgressTracker;
