"use server";

import { type BasicFormSchemaType, type FormActionState } from "~/types";
import { BasicFormSchema } from "~/schemas";
import { updateProjectBasicInfo } from "~/server/queries";

type BasicFormState = FormActionState<BasicFormSchemaType>;

export const onBasicFormSaveAction = async (
  prevState: BasicFormState,
  data: FormData,
): Promise<BasicFormState> => {
  console.log(data);
  const formData = Object.fromEntries(data);
  const parsed = BasicFormSchema.safeParse(formData);

  const projectId = formData.id as string;
  const toastId = formData.toastId as string | number;

  if (!projectId) {
    return {
      message: "Something went wrong",
      description: "Project not found",
      success: false,
      error: true,
      toastId,
    };
  }

  if (!parsed.success) {
    return {
      message: "Something went wrong",
      description: "Check the form for errors",
      success: false,
      error: true,
      fields: parsed.data,
      issues: parsed.error.issues.map((issue) => issue.message),
      toastId,
    };
  }

  try {
    await updateProjectBasicInfo(projectId, parsed.data);
    return {
      message: "Basic info updated successfully",
      success: true,
      error: false,
      toastId,
    };
  } catch (error) {
    return {
      message: error instanceof Error ? error.message : String(error),
      success: false,
      error: true,
      fields: parsed.data,
      toastId,
    };
  }
};
