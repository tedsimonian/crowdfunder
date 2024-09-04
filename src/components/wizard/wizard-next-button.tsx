import React from "react";

import { Button } from "~/components/ui/button";

type WizardNextButtonProps = {
  disabled?: boolean;
  isLastStep?: boolean;
};

const WizardNextButton = (props: WizardNextButtonProps) => (
  <Button type="submit" disabled={props.disabled}>
    {props.isLastStep ? "Submit" : "Next"}
  </Button>
);

export default WizardNextButton;
