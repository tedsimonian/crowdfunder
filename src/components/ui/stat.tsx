import React from "react";

export type StatObject = {
  name: string;
  value: string;
};

type StatProps = {
  className?: string;
} & StatObject;

const Stat = (props: StatProps) => (
  <>
    <div
      className={`flex flex-col border-gray-100 p-6 text-center sm:border-0 ${props.className}`}
    >
      <dt className="order-2 mt-2 text-base font-medium leading-6 text-gray-500 md:text-lg lg:text-lg">
        {props.name}
      </dt>
      <dd className="order-1 text-3xl font-extrabold text-indigo-600 md:text-4xl lg:text-5xl">
        {props.value}
      </dd>
    </div>
  </>
);

export default Stat;
