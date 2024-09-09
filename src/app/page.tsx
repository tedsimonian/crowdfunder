import { useMemo, Suspense } from "react";
import HeaderHOC from "~/components/header-hoc";

import Stats from "~/components/stats";
import { type StatObject } from "~/components/ui/stat";
import AllProjectsList from "./_components/all-projects-list";
import AllProjectsSkeleton from "~/components/skeletons/all-projects-skeleton";

import { formatCurrency, formatNumber } from "~/lib/utils";
import { type Tuple } from "~/types";

const stats = {
  fundedProjects: 100,
  totalPledged: 10000,
  totalPledges: 100,
};

const HomePage = () => {
  const _stats: Tuple<StatObject, 3> = useMemo(
    () => [
      {
        name: "Projects funded",
        value: formatNumber(stats?.fundedProjects || 0),
      },
      {
        name: "towards creative work",
        value: formatCurrency(stats ? Number(stats.totalPledged) : 0),
      },
      { name: "pledges", value: formatNumber(stats?.totalPledges || 0) },
    ],
    [],
  );

  return (
    <main>
      <Stats stats={_stats} />
      <div className="mb-12">
        <HeaderHOC
          header="All Projects"
          subheading="Explore creative projects brought to you by passionate people"
        >
          <Suspense fallback={<AllProjectsSkeleton />}>
            <AllProjectsList />
          </Suspense>
        </HeaderHOC>
      </div>
    </main>
  );
};

export default HomePage;
