import { useMemo } from "react";
import HeaderHOC from "~/components/header-hoc";

import Stats from "~/components/stats";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "~/components/ui/card";
import { type StatObject } from "~/components/ui/stat";
import ThreeColumns from "~/components/ui/three-columns";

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
          <ThreeColumns>
            <SampleCard />
            <SampleCard />
            <SampleCard />
          </ThreeColumns>
        </HeaderHOC>
      </div>
    </main>
  );
};

const SampleCard = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card Description</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Card Content</p>
      </CardContent>
      <CardFooter>
        <p>Card Footer</p>
      </CardFooter>
    </Card>
  );
};

export default HomePage;
