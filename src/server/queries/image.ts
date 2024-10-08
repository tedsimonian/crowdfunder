import "server-only";

import { eq } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";

import { db } from "~/server/db";
import { images, projects } from "../db/schema";
import { throwCustomError } from "~/lib/custom-error";

export const getImageById = async (id: string) => {
  return db.query.images.findFirst({
    where: eq(images.id, id),
  });
};

export const createImage = async (url: string) => {
  const user = auth();

  if (!user.userId) throwCustomError("SIGN_IN_REQUIRED");

  return db.insert(images).values({ userId: user.userId, url }).returning();
};

export const createImageAndUpdateProject = async (
  projectId: string,
  url: string,
) => {
  const user = auth();
  console.log("user", user);
  if (!user.userId) throwCustomError("SIGN_IN_REQUIRED");

  const project = await db.query.projects.findFirst({
    where: eq(projects.id, projectId),
  });

  if (!project) throwCustomError("PROJECT_NOT_FOUND");

  if (user.userId !== project.userId) throwCustomError("UNAUTHORIZED");

  try {
    return db.transaction(async (tx) => {
      const image = await tx
        .insert(images)
        .values({ userId: user.userId, url })
        .returning();

      if (!image) throwCustomError("IMAGE_CREATION_FAILED");

      return tx
        .update(projects)
        .set({ imageId: image[0]?.id })
        .where(eq(projects.id, projectId));
    });
  } catch (error) {
    console.error("Error creating image and updating project:", error);
    throwCustomError("INSERT_IMAGE_TO_PROJECT");
  }
};

export const deleteImage = async (id: string) => {
  const user = auth();

  if (!user.userId) throwCustomError("SIGN_IN_REQUIRED");

  const image = await db.query.images.findFirst({
    where: eq(images.id, id),
  });

  if (!image) throwCustomError("IMAGE_NOT_FOUND");

  if (image.userId !== user.userId) throwCustomError("UNAUTHORIZED");

  return db.delete(images).where(eq(images.id, id));
};

export const updateImage = async (id: string, url: string) => {
  const user = auth();

  if (!user.userId) throwCustomError("SIGN_IN_REQUIRED");

  const image = await db.query.images.findFirst({
    where: eq(images.id, id),
  });

  if (!image) throwCustomError("IMAGE_NOT_FOUND");

  if (image.userId !== user.userId) throwCustomError("UNAUTHORIZED");

  return db.update(images).set({ url }).where(eq(images.id, id));
};
