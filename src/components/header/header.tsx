import React from "react";

type HeaderProps = {
  header: string;
  subheading?: string;
};

const Header = (props: HeaderProps) => {
  const { header, subheading } = props;
  return (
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
  );
};

export default Header;
