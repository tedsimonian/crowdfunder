import React from "react";

import { Button } from "~/components/ui/button";
import { useWizard } from "~/hooks/useWizard";

type WizardNextButtonProps = {
  disabled?: boolean;
};

const WizardNextButton = (props: WizardNextButtonProps) => {
  const { activePageIndex, numOfSteps } = useWizard();

  const isLastStep = activePageIndex === numOfSteps - 1;

  return (
    <Button type="submit" disabled={props.disabled}>
      {isLastStep ? "Submit" : "Next"}
    </Button>
  );
};

export default WizardNextButton;
