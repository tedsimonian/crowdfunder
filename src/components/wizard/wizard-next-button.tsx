"use client";

import { Loader2 } from "lucide-react";
import React from "react";

import { Button } from "~/components/ui/button";
import { useWizard } from "~/hooks/useWizard";

type WizardNextButtonProps = {
  disabled?: boolean;
  loading?: boolean;
  submitToastMessage?: string;
};

const WizardNextButton = (props: WizardNextButtonProps) => {
  const { activePageIndex, numOfSteps } = useWizard();

  const isLastStep = activePageIndex === numOfSteps - 1;

  return (
    <Button type="submit" disabled={props.disabled}>
      {props.loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      {isLastStep ? "Submit" : "Next"}
    </Button>
  );
};

export default WizardNextButton;
