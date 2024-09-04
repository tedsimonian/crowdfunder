import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Form } from "~/components/ui/form";
import { FormInput } from "~/components/form";
import { WizardBackButton, WizardNextButton } from "~/components/wizard";

import type { StartStore } from "../types";
import { useWizard } from "~/hooks/useWizard";

const FormSchema = z.object({
  title: z.string().min(1).max(100),
  subtitle: z.string().min(1).optional(),
});

const TitleForm = () => {
  const { handleBack, handleNext, store, updateStore } =
    useWizard<StartStore>();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      title: store?.title,
      subtitle: store?.subtitle,
    },
  });

  const onSubmit = (data: z.infer<typeof FormSchema>) => {
    updateStore((previousState) => ({
      ...previousState,
      ...data,
    }));
    handleNext?.();
  };

  return (
    <div className="mt-5">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 grid-rows-1 space-y-2 lg:grid-cols-2 lg:space-x-5 lg:space-y-0">
            <FormInput
              control={form.control}
              name="title"
              label="Title"
              placeholder="Enter your title"
            />
            <FormInput
              control={form.control}
              name="subtitle"
              label="Subtitle (optional)"
              placeholder="Enter your subtitle"
            />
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

export default TitleForm;
