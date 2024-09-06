"use client";

import React from "react";
import { useFormStatus } from "react-dom";

import { Button } from "~/components/ui/button";
import { useWizard } from "~/hooks/useWizard";

type WizardNextButtonProps = {
  disabled?: boolean;
  enableToast?: boolean;
  submitToastMessage?: string;
};

const WizardNextButton = (props: WizardNextButtonProps) => {
  const { activePageIndex, numOfSteps } = useWizard();
  const { pending } = useFormStatus();

  const isLastStep = activePageIndex === numOfSteps - 1;

  return (
    <Button type="submit" disabled={props.disabled ?? pending}>
      {isLastStep ? "Submit" : "Next"}
    </Button>
  );
};

export default WizardNextButton;
