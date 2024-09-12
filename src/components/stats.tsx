import React from "react";

import Stat, { type StatObject } from "~/components/ui/stat";

import { type Tuple } from "~/types";

type StatsProps = {
  stats: Tuple<StatObject, 3>;
};

const Stats = (props: StatsProps) => (
  <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-4xl">
      <dl className="rounded-lg bg-white shadow-lg sm:grid sm:grid-cols-3">
        {props.stats.map((stat) => (
          <Stat key={stat.name} name={stat.name} value={stat.value} />
        ))}
      </dl>
    </div>
  </div>
);

export default Stats;
