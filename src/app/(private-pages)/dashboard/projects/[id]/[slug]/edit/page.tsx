import { type DynamicPageProps } from "~/types";

type DashboardProjectsEditPageProps = DynamicPageProps<{
  id: string;
  slug: string;
}>;

const DashboardProjectsEditPage = ({
  params,
}: DashboardProjectsEditPageProps) => {
  const { id, slug } = params;
  return (
    <div>
      DashboardProjectsEditPage {id} {slug}
    </div>
  );
};

export default DashboardProjectsEditPage;
