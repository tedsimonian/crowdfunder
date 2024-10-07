import {
  BasicCategoryFormSchema,
  BasicTitleFormSchema,
  BasicLocationFormSchema,
} from "~/schemas";

export const StartFormSchema = BasicCategoryFormSchema.merge(
  BasicTitleFormSchema,
).merge(BasicLocationFormSchema);
