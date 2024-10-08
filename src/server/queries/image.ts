import "server-only";

import { and, eq } from "drizzle-orm";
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

/**
 * This function creates an image and updates the project with the returned image id
 * This function is specifically used for the UploadThing projectEditBasicImage route
 *
 * @param projectId The id of the project to update
 * @param userId The user id of the user who is creating the image
 * @param url The url of the image
 * @returns The image that was created
 */
export const createImageAndUpdateProject = async (
  projectId: string,
  userId: string,
  url: string,
) => {
  const project = await db.query.projects.findFirst({
    where: and(eq(projects.id, projectId), eq(projects.userId, userId)),
  });

  if (!project) throwCustomError("PROJECT_NOT_FOUND");

  // * We pass in the userId from the UploadThing middleware, as clerk auth() does not work in the upload complete callback
  if (userId !== project.userId) throwCustomError("UNAUTHORIZED");

  try {
    return db.transaction(async (tx) => {
      const image = await tx
        .insert(images)
        .values({ userId: userId, url })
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
