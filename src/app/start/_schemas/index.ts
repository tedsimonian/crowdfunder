import { z } from "zod";

export const StartTitleFormSchema = z.object({
  title: z
    .string({
      required_error: "Please enter a title",
      invalid_type_error: "Please enter a title",
    })
    .min(1, {
      message: "Please enter a title",
    })
    .max(100, {
      message: "Title must be less than 100 characters",
    }),
  subtitle: z.string().optional(),
});

export const StartCategoryFormSchema = z.object({
  category: z.string({
    required_error: "Please select a category",
    invalid_type_error: "Please select a category",
  }),
  subcategory: z.string({
    required_error: "Please select a subcategory",
    invalid_type_error: "Please select a subcategory",
  }),
});

export const StartLocationFormSchema = z.object({
  location: z.string({
    required_error: "Please select a location",
    invalid_type_error: "Please select a location",
  }),
});

export const StartFormSchema = StartCategoryFormSchema.merge(
  StartTitleFormSchema,
).merge(StartLocationFormSchema);
