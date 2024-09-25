"use client";

import { useState } from "react";

import { Button } from "~/components/ui/button";
import ProgressTracker from "../../../_components/progress-tracker";
import {
  BasicForm,
  FundingForm,
  RewardsForm,
  MilestonesForm,
  CommunityForm,
  ReviewForm,
} from "../../../_components/forms";

import { useProjectStore } from "~/state/project/project-store";
import { type DynamicPageProps } from "~/types";

type DashboardProjectsEditPageProps = DynamicPageProps<{
  id: string;
  slug: string;
}>;

const DashboardProjectsEditPage = ({
  params,
}: DashboardProjectsEditPageProps) => {
  const { id, slug } = params;
  const [currentStep, setCurrentStep] = useState(0);
  const project = useProjectStore.use.project();
  const { projectStatus } = project;

  const steps = [
    { name: "Basic", component: BasicForm },
    { name: "Funding", component: FundingForm },
    { name: "Rewards", component: RewardsForm },
    { name: "Milestones", component: MilestonesForm },
    { name: "Community", component: CommunityForm },
    { name: "Review", component: ReviewForm },
  ];

  const CurrentStepComponent = steps[currentStep]!.component;

  const handleLaunchProject = () => {
    console.log("launchProject");
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="mb-8 text-3xl font-bold">Edit Your Project</h1>
      <ProgressTracker steps={steps} currentStep={currentStep} />
      <div className="mt-8">
        <CurrentStepComponent />
      </div>
      <div className="mt-8 flex justify-between">
        <Button
          onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
          disabled={currentStep === 0}
        >
          Previous
        </Button>
        <Button
          onClick={() =>
            setCurrentStep(Math.min(steps.length - 1, currentStep + 1))
          }
          disabled={currentStep === steps.length - 1}
        >
          Next
        </Button>
      </div>
      {projectStatus === "APPROVED" && (
        <div className="mt-8">
          <Button onClick={handleLaunchProject} className="w-full">
            Launch Project
          </Button>
        </div>
      )}
    </div>
  );
};

export default DashboardProjectsEditPage;
