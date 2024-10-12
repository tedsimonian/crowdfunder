import { z } from "zod";

export const BasicTitleFormSchema = z.object({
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
  subtitle: z.string().nullable(),
});

export const BasicCategoryFormSchema = z.object({
  category: z.string({
    required_error: "Please select a category",
    invalid_type_error: "Please select a category",
  }),
  subcategory: z.string({
    required_error: "Please select a subcategory",
    invalid_type_error: "Please select a subcategory",
  }),
});

export const BasicLocationFormSchema = z.object({
  location: z.string({
    required_error: "Please select a location",
    invalid_type_error: "Please select a location",
  }),
});

export const BasicOtherFormSchema = z.object({
  description: z.string().min(1, "Description is required"),
  campaignEndDate: z.coerce
    .date({
      required_error: "Campaign end date is required",
      invalid_type_error: "Campaign end date is required",
    })
    .nullable(),
});

export const BasicFormSchema = BasicCategoryFormSchema.merge(
  BasicTitleFormSchema,
)
  .merge(BasicLocationFormSchema)
  .merge(BasicOtherFormSchema);
