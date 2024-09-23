import React from "react";

import MyProjectCard from "../../_components/my-project-card";

import { type Project } from "~/types";

type MyProjectsGridViewProps = {
  projects: Project[];
};

const MyProjectsGridView = ({ projects }: MyProjectsGridViewProps) => {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <MyProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
};

export default React.memo(MyProjectsGridView);
