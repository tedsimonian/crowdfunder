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

  return (
    <Fallback shouldShow={!isEmpty} fallback={<EmptyProjectList />}>
      <ThreeColumns>
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description ?? ""}
            imageUrl={project.image?.url ?? ""}
            fundingGoal={project.goalAmount ? Number(project.goalAmount) : 0}
            currentFunding={0}
            category={project.category ?? ""}
            subcategory={project.subcategory ?? ""}
            endDate={project.campaignEndDate}
            ownerName={"John Doe"}
            ownerAvatarUrl={""}
          />
        ))}
      </ThreeColumns>
    </Fallback>
  );
};

export default CategoryProjectsList;
