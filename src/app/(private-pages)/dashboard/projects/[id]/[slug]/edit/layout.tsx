import ProjectStoreProvider from "~/app/(private-pages)/dashboard/_context/project-context";

import { type ProjectState as ProjectBaseState } from "~/state/project/slices/project-slice";
import { getMyProjectByIdAndSlug } from "~/server/queries";
import { type DynamicPageProps } from "~/types";
import { type ProjectStateProps } from "~/state/project/project-store";

type DashboardProjectsEditLayoutProps = DynamicPageProps<{
  id: string;
  slug: string;
}> & {
  children: React.ReactNode;
};

const DashboardProjectsEditLayout = async ({
  children,
  params,
}: DashboardProjectsEditLayoutProps) => {
  const { id, slug } = params;

  // fetch project
  const project = await getMyProjectByIdAndSlug(id, slug);

  const projectProgress: ProjectBaseState = {
    id: project?.id ?? "",
    progress: {
      basic: 0,
      funding: 0,
      rewards: 0,
      milestones: 0,
      community: 0,
      review: 0,
    },
    projectStatus: "DRAFT",
  };

  const defaultProjectStore = {
    ...project,
    ...projectProgress,
    goalAmount: Number(project?.goalAmount ?? 0),
  } as ProjectStateProps;

  return (
    <ProjectStoreProvider {...defaultProjectStore}>
      {children}
    </ProjectStoreProvider>
  );
};

export default DashboardProjectsEditLayout;
