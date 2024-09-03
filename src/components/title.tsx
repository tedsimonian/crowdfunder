import React from "react";

type TitleProps = {
  text: string;
  description?: string;
};

const Title = (props: TitleProps) => {
  const { text, description } = props;

  return (
    <div className="border-b border-gray-200 pb-5">
      <h3 className="text-2xl font-medium leading-6 text-gray-900">{text}</h3>
      {description ?? (
        <p className="mt-2 max-w-4xl text-sm text-gray-500">{description}</p>
      )}
    </div>
  );
};

export default Title;
