import { cn } from "~/lib/utils";

type SpacerProps = {
  size?: "small" | "medium" | "large" | number;
  axis?: "vertical" | "horizontal";
  className?: string;
};

const getPaddingClasses = (
  size: SpacerProps["size"],
  axis: SpacerProps["axis"],
): string => {
  const paddingAxis = axis === "horizontal" ? "px-" : "py-";

  if (typeof size === "number") {
    return `${paddingAxis}[${size}px]`;
  }

  switch (size) {
    case "small":
      return `${paddingAxis}2`;
    case "large":
      return `${paddingAxis}6`;
    case "medium":
    default:
      return `${paddingAxis}4`;
  }
};

const Spacer = ({
  size = "medium",
  axis = "vertical",
  className,
}: SpacerProps) => {
  return (
    <div
      className={cn("flex-shrink-0", getPaddingClasses(size, axis), className)}
      aria-hidden="true"
    />
  );
};

export default Spacer;
