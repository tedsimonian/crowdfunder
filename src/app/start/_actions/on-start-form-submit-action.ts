"use server";

import { type z } from "zod";

import { type FormActionState } from "~/types";
import { StartFormSchema } from "../_schemas";

type StartFormState = FormActionState<z.infer<typeof StartFormSchema>>;

export const onStartFormSubmitAction = async (
  prevState: StartFormState,
  data: FormData,
): Promise<StartFormState> => {
  console.log("onStartFormSubmitAction", data);
  const formData = Object.fromEntries(data);
  const parsed = StartFormSchema.safeParse(formData);

  if (!parsed.success) {
    return {
      message: "Invalid form data",
      success: false,
      error: true,
      fields: parsed.data,
      issues: parsed.error.issues.map((issue) => issue.message),
    };
  }

  return { message: "Success", success: true, error: false };
};
