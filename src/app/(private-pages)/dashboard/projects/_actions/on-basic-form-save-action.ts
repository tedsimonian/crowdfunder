"use server";

import { type BasicFormSchemaType, type FormActionState } from "~/types";
import { BasicFormSchema } from "~/schemas";
import { createProject } from "~/server/queries";

type BasicFormState = FormActionState<BasicFormSchemaType>;

export const onBasicFormSaveAction = async (
  prevState: BasicFormState,
  data: FormData,
): Promise<BasicFormState> => {
  const formData = Object.fromEntries(data);
  const parsed = BasicFormSchema.safeParse(formData);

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
