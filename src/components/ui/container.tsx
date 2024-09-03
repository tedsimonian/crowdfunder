import React from "react";

import { cn } from "~/lib/utils";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
};

const Container = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & ContainerProps
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("ml-auto mr-auto max-w-7xl pl-3 pr-3", className)}
    {...props}
  />
));

Container.displayName = "Container";

export default Container;
