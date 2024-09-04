import React from "react";

import { Button } from "~/components/ui/button";
import { cn } from "~/lib/utils";

type WizardBackButtonProps = {
  disabled?: boolean;
  isFirstStep?: boolean;
  onClick?: () => void;
};

const WizardBackButton = (props: WizardBackButtonProps) => (
  <Button
    type="button"
    className={cn(
      props.isFirstStep
        ? "hover bg-gray-200 text-black hover:bg-gray-400"
        : "bg-red-500 hover:bg-red-700",
    )}
    onClick={props?.onClick}
    disabled={props.disabled}
  >
    {props.isFirstStep ? "Back" : "Cancel"}
  </Button>
);

export default WizardBackButton;
