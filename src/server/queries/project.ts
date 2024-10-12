import "server-only";

import { eq, and } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";

import { db } from "~/server/db";
import { projects, ProjectStatus } from "../db/schema";
import { slugify } from "~/lib/utils";
import { throwCustomError } from "~/lib/custom-error";
import {
  type ProjectStatusType,
  type NewProject,
  type BasicFormSchemaType,
} from "~/types";

export const getProjects = async () => {
  return db.query.projects.findMany();
};

export const getProjectsWithImage = async () => {
  return db.query.projects.findMany({
    with: {
      image: true,
    },
  });
};

export const getProjectsByCategory = async (category: string) => {
  return db.query.projects.findMany({
    where: eq(projects.category, category),
  });
};

export const getProjectByIdAndSlug = async (id: string, slug: string) => {
  return db.query.projects.findFirst({
    columns: {
      id: true,
      title: true,
      subtitle: true,
      description: true,
      category: true,
      subcategory: true,
      location: true,
      campaignEndDate: true,
      goalAmount: true,
    },
    with: {
      image: true,
      budgets: true,
      milestones: true,
      contract: true,
      rewards: true,
      rewardItems: true,
    },
    where: and(eq(projects.id, id), eq(projects.slug, slug)),
  });
};

export const getMyProjects = async () => {
  const user = auth();

  if (!user.userId) throwCustomError("UNAUTHORIZED");

  return db.query.projects.findMany({
    with: {
      image: true,
    },
    where: eq(projects.userId, user.userId),
  });
};

export const createProject = async (data: NewProject) => {
  const user = auth();

  if (!user.userId) throwCustomError("SIGN_IN_REQUIRED");

  try {
    return db.transaction(async (tx) => {
      // Generate initial slug from the title
      let slug = slugify(data.title);

      // Check if a project with the given slug already exists
      const existingProject = await tx
        .select({ id: projects.id })
        .from(projects)
        .where(eq(projects.slug, slug))
        .limit(1);

      // If a project with the same slug exists, generate a new slug with a counter
      if (existingProject.length > 0) {
        slug = slugify(data.title, existingProject.length);
      }

      // Insert the project with the unique slug
      return tx
        .insert(projects)
        .values({ ...data, slug, userId: user.userId })
        .returning({
          id: projects.id,
          slug: projects.slug,
        });
    });
  } catch (error) {
    console.error("Error creating project:", error);
    throwCustomError("PROJECT_CREATION_FAILED");
  }
};

export const updateProjectBasicInfo = async (
  id: string,
  data: BasicFormSchemaType,
) => {
  const user = auth();

  if (!user.userId) throwCustomError("SIGN_IN_REQUIRED");

  return db.transaction(async (tx) => {
    const project = await tx
      .select()
      .from(projects)
      .where(and(eq(projects.id, id), eq(projects.userId, user.userId)))
      .limit(1);

    if (project.length === 0) throwCustomError("PROJECT_NOT_FOUND");

    const foundProject = project[0]!;

    if (foundProject.userId !== user.userId) throwCustomError("UNAUTHORIZED");

    const dataToUpdate = data as typeof projects.$inferInsert;

    // check if title has changed, if it has, regenerate slug
    if (dataToUpdate.title !== foundProject.title) {
      const slug = slugify(dataToUpdate.title);
      dataToUpdate.slug = slug;
    }

    return tx
      .update(projects)
      .set({
        ...dataToUpdate,
      })
      .returning({
        id: projects.id,
        slug: projects.slug,
        title: projects.title,
      });
  });
};

export const deleteProject = async (id: string, slug: string) => {
  const user = auth();

  if (!user.userId) throwCustomError("SIGN_IN_REQUIRED");

  return db.transaction(async (tx) => {
    const project = await tx
      .select()
      .from(projects)
      .where(and(eq(projects.id, id), eq(projects.slug, slug)))
      .limit(1);

    // Check if the project exists
    if (project.length === 0) throwCustomError("PROJECT_NOT_FOUND");

    const foundProject = project[0]!;

    // Check if the project belongs to the user
    if (foundProject.userId !== user.userId) throwCustomError("UNAUTHORIZED");

    const projectStatus = foundProject.status as ProjectStatusType;

    switch (projectStatus) {
      case ProjectStatus.DRAFT:
        return tx
          .delete(projects)
          .where(and(eq(projects.id, id), eq(projects.userId, user.userId)))
          .returning({
            id: projects.id,
            slug: projects.slug,
            title: projects.title,
          });
      case ProjectStatus.SUBMITTED:
        throwCustomError(
          "PROJECT_BAD_STATUS",
          "You can't delete a submitted project.",
        );
      case ProjectStatus.PENDING:
        throwCustomError(
          "PROJECT_BAD_STATUS",
          "You can't delete a pending project.",
        );
      case ProjectStatus.REVISION_NEEDED:
        throwCustomError(
          "PROJECT_BAD_STATUS",
          "You can't delete a revision needed project.",
        );
      case ProjectStatus.APPROVED:
        throwCustomError(
          "PROJECT_BAD_STATUS",
          "You can't delete an approved project.",
        );
      case ProjectStatus.LIVE:
        throwCustomError(
          "PROJECT_BAD_STATUS",
          "You can't delete a live project.",
        );
      case ProjectStatus.FUNDED:
        throwCustomError(
          "PROJECT_BAD_STATUS",
          "You can't delete a funded project.",
        );
      case ProjectStatus.NOT_FUNDED:
        throwCustomError(
          "PROJECT_BAD_STATUS",
          "You can't delete a not funded project.",
        );
      case ProjectStatus.CANCELLED:
        throwCustomError(
          "PROJECT_BAD_STATUS",
          "You can't delete a cancelled project.",
        );
      default:
        throwCustomError("PROJECT_DELETION_FAILED");
    }
  });
};
