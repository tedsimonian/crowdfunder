import React from "react";

type FallbackProps = {
  shouldShow: boolean;
  fallback: React.ReactElement;
  children: React.ReactNode;
};

const Fallback = (props: FallbackProps) => {
  const { shouldShow, children, fallback: FallbackComponent } = props;

  if (shouldShow) {
    return <>{children}</>;
  }

  return FallbackComponent;
};

export default Fallback;
