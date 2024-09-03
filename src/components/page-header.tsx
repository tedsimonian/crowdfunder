import React from "react";

type PageHeaderProps = {
  header: string;
  subheading?: string | null;
};

const PageHeader = (props: PageHeaderProps) => {
  const { header, subheading } = props;

  return (
    <div>
      <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl sm:tracking-tight">
        {header}
      </h1>
      {subheading && <p className="mt-2 text-xl text-gray-500">{subheading}</p>}
    </div>
  );
};

export default PageHeader;
