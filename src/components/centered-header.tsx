import React from "react";

type HeadingCenteredProps = {
  line1: string;
  line2?: string;
  children?: React.ReactNode;
};

const HeadingCentered = (props: HeadingCenteredProps) => (
  <div className="bg-white">
    <div className="mx-auto max-w-7xl px-4 py-12 text-center sm:px-6 lg:px-8 lg:py-16">
      <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
        <span className="block">{props.line1}</span>
        {props.line2 && <span className="block">{props.line2}</span>}
      </h2>
      {props.children && (
        <div className="mt-8 flex justify-center">{props.children}</div>
      )}
    </div>
  </div>
);

export default HeadingCentered;
