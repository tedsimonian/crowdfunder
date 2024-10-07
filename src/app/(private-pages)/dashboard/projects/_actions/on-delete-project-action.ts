"use server";

import { type ActionState } from "~/types";
import { deleteProject } from "~/server/queries";

export const onDeleteProjectAction = async (
  projectId: string,
  slug: string,
): Promise<ActionState> => {
  try {
    const deletedProjects = await deleteProject(projectId, slug);
    const deletedProject = deletedProjects[0]!;

    return {
      message: `Project ${deletedProject.title} deleted successfully`,
      success: true,
      error: false,
    };
  } catch (error) {
    return {
      message: error instanceof Error ? error.message : String(error),
      success: false,
      error: true,
    };
  }
};
