import "server-only";

import { eq } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";

import { db } from "~/server/db";
import { projects } from "../db/schema";
import { slugify } from "~/lib/utils";
import { throwCustomError } from "~/lib/customer-error";

export type Project = typeof projects.$inferSelect; // return type when queried
export type NewProject = Omit<typeof projects.$inferInsert, "slug" | "userId">; // insert type

export const getProjects = async () => {
  return db.query.projects.findMany();
};

export const getProjectsByCategory = async (category: string) => {
  return db.query.projects.findMany({
    where: eq(projects.category, category),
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
