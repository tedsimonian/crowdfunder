import React from "react";
import { Button, type ButtonProps } from "../ui/button";
import { cn } from "~/lib/utils";

type FormButtonProps = {
  text?: string;
  Icon?: (props: React.ComponentProps<"svg">) => JSX.Element;
  iconPosition?: "left" | "right" | "center";
  onClick?: () => void;
  className?: string;
} & ButtonProps;

const FormButton = (props: FormButtonProps) => {
  const {
    text,
    Icon,
    onClick,
    className,
    iconPosition = "right",
    ...rest
  } = props;

  const hasIcon = !!Icon;
  const isRight = iconPosition === "right";
  const isLeft = iconPosition === "left";
  const isCenter = iconPosition === "center";

  return (
    <Button
      {...rest}
      onClick={onClick}
      className={cn(
        hasIcon ? "inline-flex items-center" : "",
        className ? className : "",
      )}
    >
      {hasIcon && isLeft && <Icon className="mr-2 h-5 w-5" />}
      {hasIcon && isCenter && <Icon className="h-5 w-5" />}
      {text && text}
      {hasIcon && isRight && <Icon className="ml-2 h-5 w-5" />}
    </Button>
  );
};

export default FormButton;
