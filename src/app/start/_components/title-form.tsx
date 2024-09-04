import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import FormInput from "../form/FormInput";

import type { Store } from "../types";
import { useWizard } from "~/hooks/useWizard";
import { WizardBackButton, WizardNextButton } from "~/components/wizard";

type InputData = {
  title: string;
  subtitle: string;
};

const schema = z.object({
  title: z.string().min(1).max(100),
  subtitle: z.string().min(1).or(z.literal("")),
});

const TitleForm = () => {
  const {
    handleBack,
    handleNext,
    activePageIndex,
    numOfSteps,
    store,
    updateStore,
  } = useWizard<Store<string>>();

  const titleDef = store?.title;
  const subtitleDef = store?.subtitle;

  const defaultValues = {
    title: titleDef,
    subtitle: subtitleDef,
  };

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<InputData>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  const onSubmit = (data: InputData) => {
    updateStore((previousState) => ({
      ...previousState,
      ...data,
    }));
    handleNext?.();
  };

  return (
    <div className="mt-5">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 grid-rows-1 space-y-2 lg:grid-cols-2 lg:space-x-5 lg:space-y-0">
          <FormInput
            id="title"
            name="title"
            label="Title"
            errors={errors}
            register={register}
          />
          <FormInput
            id="subtitle"
            name="subtitle"
            label="Subtitle (optional)"
            errors={errors}
            register={register}
          />
        </div>
        <div className="my-5 flex flex-row items-center justify-between">
          <WizardBackButton
            onClick={handleBack}
            disabled={isSubmitting}
            isFirstStep={activePageIndex !== 0}
          />
          <WizardNextButton
            disabled={isSubmitting}
            isLastStep={activePageIndex === numOfSteps - 1}
          />
        </div>
      </form>
    </div>
  );
};

export default TitleForm;
