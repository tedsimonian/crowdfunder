import { type DynamicPageProps } from "~/types";

type DashboardProjectsEditPageProps = DynamicPageProps<{
  projectId: string;
}>;

const DashboardProjectsEditPage = ({
  params,
}: DashboardProjectsEditPageProps) => {
  return <div>DashboardProjectsEditPage {params.projectId}</div>;
};

export default DashboardProjectsEditPage;
