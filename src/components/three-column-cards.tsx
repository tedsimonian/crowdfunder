import React from "react";

type ThreeColumnCardsProps = {
  header: string;
  subheading?: string;
  children: React.ReactNode;
};

const ThreeColumnCards = (props: ThreeColumnCardsProps) => {
  const { header, subheading, children } = props;
  return (
    <div className="relative bg-gray-50 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0">
        <div className="h-1/3 bg-white sm:h-2/3" />
      </div>
      <div className="relative mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            {header}
          </h2>
          {subheading && (
            <p className="mx-auto mt-3 max-w-2xl text-xl text-gray-500 sm:mt-4">
              {subheading}
            </p>
          )}
        </div>
        <div className="mx-auto mt-12 grid max-w-lg gap-5 lg:max-w-none lg:grid-cols-3">
          {children}
        </div>
      </div>
    </div>
  );
};

export default ThreeColumnCards;
