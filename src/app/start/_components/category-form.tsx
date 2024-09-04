import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Form } from "~/components/ui/form";
import { WizardBackButton, WizardNextButton } from "~/components/wizard";
import { FormSelect } from "~/components/form";

import { useWizard } from "~/hooks/useWizard";
import _categories from "~/data/_categories.json";
import { type CategoryType, type StartStore } from "../types";

const FormSchema = z.object({
  category: z.string({
    required_error: "Please select a category",
    invalid_type_error: "Please select a category",
  }),
  subcategory: z.string({
    required_error: "Please select a subcategory",
    invalid_type_error: "Please select a subcategory",
  }),
});

const CategoryForm = () => {
  const { handleBack, handleNext, store, updateStore } =
    useWizard<StartStore>();

  const categories = _categories as CategoryType[];

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      category: store?.category,
      subcategory: store?.subcategory,
    },
  });

  const watchCategory = form.watch("category");
  const subcategories =
    categories.find((c) => c.id === watchCategory)?.subcategories ?? [];

  const onSubmit = (data: z.infer<typeof FormSchema>) => {
    updateStore((previousState) => {
      return {
        ...previousState,
        ...data,
      };
    });

    handleNext?.();
  };

  return (
    <div className="mt-5">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 grid-rows-1 space-y-2 lg:grid-cols-2 lg:space-x-5 lg:space-y-0">
            <FormSelect
              control={form.control}
              name="category"
              label="Category"
              placeholder="Select a category..."
              options={categories.map((c) => ({
                label: c.label,
                value: c.id,
              }))}
            />
            {watchCategory && (
              <FormSelect
                control={form.control}
                name="subcategory"
                label="Subcategory"
                placeholder="Select a subcategory..."
                options={subcategories.map((s) => ({
                  label: s.label,
                  value: s.id,
                }))}
              />
            )}
          </div>
          <div className="my-5 flex flex-row items-center justify-between">
            <WizardBackButton
              onClick={handleBack}
              disabled={form.formState.isSubmitting}
            />
            <WizardNextButton disabled={form.formState.isSubmitting} />
          </div>
        </form>
      </Form>
    </div>
  );
};

export default CategoryForm;
