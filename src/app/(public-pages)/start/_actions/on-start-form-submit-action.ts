"use server";

import { type z } from "zod";

import { type FormActionState } from "~/types";
import { StartFormSchema } from "../_schemas";
import { createProject } from "~/server/queries";
import { getInternalRoute } from "~/lib/routes";

type StartFormState = FormActionState<z.infer<typeof StartFormSchema>>;

export const onStartFormSubmitAction = async (
  prevState: StartFormState,
  data: FormData,
): Promise<StartFormState> => {
  const formData = Object.fromEntries(data);
  const parsed = StartFormSchema.safeParse(formData);

  if (!parsed.success) {
    return {
      message: "Something went wrong",
      success: false,
      error: true,
      fields: parsed.data,
      issues: parsed.error.issues.map((issue) => issue.message),
    };
  }

  try {
    const project = await createProject(parsed.data);
    return {
      message: "Project created successfully",
      description: "Redirecting to your project...",
      success: true,
      error: false,
      redirectUrl: getInternalRoute("edit_project", {
        id: project[0]?.id ?? "",
        slug: project[0]?.slug ?? "",
      }),
    };
  } catch (error) {
    return {
      message: error instanceof Error ? error.message : String(error),
      success: false,
      error: true,
      fields: parsed.data,
    };
  }
};
