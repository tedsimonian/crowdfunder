import React from "react";

import { Button } from "~/components/ui/button";

import useWizard from "~/hooks/useWizard";
import { cn } from "~/lib/utils";

type WizardBackButtonProps = {
  disabled?: boolean;
  onClick?: () => void;
};

const WizardBackButton = (props: WizardBackButtonProps) => {
  const { activePageIndex } = useWizard();

  const isFirstStep = activePageIndex === 0;

  return (
    <Button
      type="button"
      className={cn(
        !isFirstStep
          ? "hover bg-gray-200 text-black hover:bg-gray-400"
          : "bg-red-500 hover:bg-red-700",
      )}
      onClick={props?.onClick}
      disabled={props.disabled}
    >
      {!isFirstStep ? "Back" : "Cancel"}
    </Button>
  );
};

export default WizardBackButton;
