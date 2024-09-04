import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Form } from "~/components/ui/form";
import { FormCombobox } from "~/components/form";
import { WizardBackButton, WizardNextButton } from "~/components/wizard";

import type { StartStore } from "../types";
import { useWizard } from "~/hooks/useWizard";

import _countries from "~/data/countries.json";

const FormSchema = z.object({
  location: z.string({
    required_error: "Please select a location",
    invalid_type_error: "Please select a location",
  }),
});

const LocationForm = () => {
  const { handleBack, store, updateStore } = useWizard<StartStore>();
  const [isProcessing, setIsProcessing] = useState(false);

  const countries = _countries.map((country) => ({
    id: country.code,
    label: country.name,
  }));

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      location: store?.location,
    },
  });

  const onSubmit = (data: z.infer<typeof FormSchema>) => {
    setIsProcessing(true);
    updateStore((previousState) => ({
      ...previousState,
      ...data,
    }));

    // const dataInput = {
    //   title: store.title,
    //   subtitle: store?.subtitle ?? "",
    //   category: store.category.value,
    //   subcategory: store.subcategory.value,
    //   location: data.location.value,
    // };

    // TODO: create project through db call
    console.log(store);
  };

  return (
    <div className="mt-5">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 grid-rows-1 lg:grid-cols-2 lg:space-x-5 lg:space-y-0">
            <FormCombobox
              control={form.control}
              name="location"
              label="Location"
              placeholder="Select a location..."
              buttonLabel="Select a location..."
              emptyMessage="No location found"
              options={countries.map((c) => ({
                label: c.label,
                value: c.id,
              }))}
            />
          </div>
          <div className="my-5 flex flex-row items-center justify-between">
            <WizardBackButton
              onClick={handleBack}
              disabled={form.formState.isSubmitting}
            />
            <WizardNextButton
              disabled={form.formState.isSubmitting || isProcessing}
            />
          </div>
        </form>
      </Form>
    </div>
  );
};

export default LocationForm;
