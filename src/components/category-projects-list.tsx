"use server";

import ProjectCard from "~/components/project-card";
import ThreeColumns from "~/components/ui/three-columns";
import Fallback from "~/components/fallback";
import EmptyProjectList from "~/components/empty/empty-project-list";

import { getProjectsByCategory } from "~/server/queries";

type CategoryProjectsListProps = {
  category: string;
};

const CategoryProjectsList = async ({
  category,
}: CategoryProjectsListProps) => {
  const projects = await getProjectsByCategory(category);
  const isEmpty = projects.length === 0;
  // Create an end date 1 day from now
  const endDate = new Date(Date.now() + 72 * 60 * 60 * 1000);

  return (
    <Fallback shouldShow={!isEmpty} fallback={<EmptyProjectList />}>
      <ThreeColumns>
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description ?? ""}
            imageUrl={project.image?.url ?? ""}
            fundingGoal={100}
            currentFunding={12}
            category={project.category || ""}
            subcategory={project.subcategory ?? ""}
            endDate={endDate}
            ownerName={"John Doe"}
            ownerAvatarUrl={""}
          />
        ))}
      </ThreeColumns>
    </Fallback>
  );
};

export default CategoryProjectsList;
