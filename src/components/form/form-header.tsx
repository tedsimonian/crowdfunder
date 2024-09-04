import React from "react";

type FormHeaderProps = {
  title: string;
  subtitle?: string;
};

const FormHeader = (props: FormHeaderProps) => {
  const { title, subtitle } = props;
  return (
    <div>
      <h3 className="text-lg font-medium leading-6 text-gray-900">{title}</h3>
      {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
    </div>
  );
};

export default FormHeader;
