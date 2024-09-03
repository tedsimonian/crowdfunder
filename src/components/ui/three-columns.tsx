import React from "react";

type ThreeColumnsProps = {
  children: React.ReactNode;
};

const ThreeColumns = (props: ThreeColumnsProps) => {
  const { children } = props;
  return (
    <div className="mx-auto mt-12 grid max-w-lg gap-5 lg:max-w-none lg:grid-cols-3">
      {children}
    </div>
  );
};

export default ThreeColumns;
