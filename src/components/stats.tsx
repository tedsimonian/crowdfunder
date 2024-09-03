import React from "react";

import Stat, { type StatObject } from "~/components/ui/stat";

import { type Tuple } from "~/types";

type StatsProps = {
  stats: Tuple<StatObject, 3>;
};

const Stats = (props: StatsProps) => (
  <div className="bg-gray-50 pt-12 sm:pt-16">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          Bring a creative project to life.
        </h2>
        <p className="mt-3 text-xl text-gray-500 sm:mt-4">On Fundmeister:</p>
      </div>
    </div>
    <div className="mt-10 bg-white pb-12 sm:pb-16">
      <div className="relative">
        <div className="absolute inset-0 h-1/2 bg-gray-50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <dl className="rounded-lg bg-white shadow-lg sm:grid sm:grid-cols-3">
              {props.stats.map((stat) => (
                <Stat key={stat.name} name={stat.name} value={stat.value} />
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default Stats;
