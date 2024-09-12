"use server";

import { type z } from "zod";

import { type FormActionState } from "~/types";
import { StartFormSchema } from "../_schemas";
import { createProject } from "~/server/queries";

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
    console.log("Project created successfully:", project);
    return {
      message: "Project created successfully",
      description: "Redirecting to your project...",
      success: true,
      error: false,
      redirectUrl: `/project/${project[0]?.id}/${project[0]?.slug}`,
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
