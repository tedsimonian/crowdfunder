/* eslint-disable @typescript-eslint/only-throw-error */
import { z } from "zod";

import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";
import { auth } from "@clerk/nextjs/server";
import { createImageAndUpdateProject } from "~/server/queries";

const f = createUploadthing();

// FileRouter for your app, can contain multiple FileRoutes
export const ourFileRouter = {
  // Define as many FileRoutes as you like, each with a unique routeSlug
  projectEditBasicImage: f({
    image: { maxFileSize: "4MB", maxFileCount: 1, minFileCount: 1 },
  })
    .input(z.object({ projectId: z.string() }))
    // Set permissions and file types for this FileRoute
    .middleware(async ({ req: _req, input }) => {
      // This code runs on your server before upload
      const user = auth();

      // If you throw, the user will not be able to upload
      if (!user.userId) throw new UploadThingError("Unauthorized");

      // Whatever is returned here is accessible in onUploadComplete as `metadata`
      return { userId: user.userId, projectId: input.projectId };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      // This code RUNS ON YOUR SERVER after upload
      console.log("metadata", metadata);
      try {
        await createImageAndUpdateProject(
          metadata.projectId,
          metadata.userId,
          file.url,
        );
      } catch (error: unknown) {
        console.error(error);
        if (error instanceof Error) {
          return { success: false, error: error.message };
        }
        return { success: false, error: "Unknown error" };
      }
      // !!! Whatever is returned here is sent to the client-side `onClientUploadComplete` callback
      return { success: true, uploadedBy: metadata.userId, imageUrl: file.url };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
