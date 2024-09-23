"use server";

import GridListView from "~/components/grid-list-view";
import MyProjectsGridView from "./my-projects-grid";
import MyProjectsTableView from "./my-projects-table";
import Fallback from "~/components/fallback";
import EmptyProjectList from "~/components/empty/empty-project-list";

import { getMyProjects } from "~/server/queries";

const MyProjects = async () => {
  const projects = await getMyProjects();
  const isEmpty = projects.length === 0;

  return (
    <Fallback shouldShow={!isEmpty} fallback={<EmptyProjectList />}>
      <GridListView
        title="My Projects"
        gridComponent={<MyProjectsGridView projects={projects} />}
        listComponent={<MyProjectsTableView projects={projects} />}
      />
    </Fallback>
  );
};

export default MyProjects;
