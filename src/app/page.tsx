import { useMemo, Suspense } from "react";

import Stats from "~/components/stats";
import { type StatObject } from "~/components/ui/stat";
import AllProjectsList from "~/components/all-projects-list";
import PageContainer from "~/components/page-container";
import { Header, HeaderHOC } from "~/components/header";
import Spacer from "~/components/ui/spacer";
import ProjectsSkeleton from "~/components/skeletons/projects-skeleton";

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
    <PageContainer className="mb-12">
      <HeaderHOC
        header="Bring a creative project to life"
        subheading="on Fundmeister"
      >
        <Stats stats={_stats} />
      </HeaderHOC>
      <Spacer />
      <Header
        header="All Projects"
        subheading="Explore creative projects brought to you by passionate people"
      />
      <Spacer />
      <Suspense fallback={<ProjectsSkeleton />}>
        <AllProjectsList />
      </Suspense>
    </PageContainer>
  );
};

export default HomePage;
