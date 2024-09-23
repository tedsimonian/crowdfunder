import { type DynamicPageProps } from "~/types";

type ProjectPageProps = DynamicPageProps<{
  projectId: string;
  slug: string;
}>;

const ProjectPage = ({ params }: ProjectPageProps) => {
  const { projectId, slug } = params;

  return (
    <div>
      ProjectPage: {projectId} {slug}
    </div>
  );
};

export default ProjectPage;
