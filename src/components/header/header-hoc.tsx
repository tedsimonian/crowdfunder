import React from "react";

type HeaderHOCProps = {
  header: string;
  subheading?: string;
  children: React.ReactNode;
};

const HeaderHOC = (props: HeaderHOCProps) => {
  const { header, subheading, children } = props;
  return (
    <div className="bg-gray-50 pt-12 sm:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            {header}
          </h2>
          {subheading && (
            <p className="mt-3 text-xl text-gray-500 sm:mt-4">{subheading}</p>
          )}
        </div>
      </div>
      <div className="mt-10 bg-white pb-12 sm:pb-16">
        <div className="relative">
          <div className="absolute inset-0 h-1/2 bg-gray-50" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderHOC;
