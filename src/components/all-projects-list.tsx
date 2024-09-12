"use server";

import ProjectCard from "~/components/project-card";
import ThreeColumns from "~/components/ui/three-columns";
import Fallback from "~/components/fallback";
import EmptyProjectList from "~/components/empty/empty-project-list";

import { getProjects } from "~/server/queries";

const AllProjectsList = async () => {
  const projects = await getProjects();

  const isEmptyProjects = projects.length === 0;
  // Create an end date 1 day from now
  const endDate = new Date(Date.now() + 72 * 60 * 60 * 1000);

  return (
    <Fallback shouldShow={isEmptyProjects} fallback={<EmptyProjectList />}>
      <ThreeColumns>
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description ?? ""}
            imageUrl={project.imageId ?? ""}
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

export default AllProjectsList;
