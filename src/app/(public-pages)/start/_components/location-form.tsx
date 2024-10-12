"use client";

import { useEffect, useMemo, useState } from "react";
import { useFormState } from "react-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAuth } from "@clerk/nextjs";
import { useSetAtom } from "jotai";

import { Form } from "~/components/ui/form";
import { FormCombobox, FormIssues } from "~/components/form";
import { WizardBackButton, WizardNextButton } from "~/components/wizard";

import type { StartStore } from "../types";
import { useWizard } from "~/hooks/useWizard";
import { onStartFormSubmitAction } from "../_actions/on-start-form-submit-action";

import { BasicLocationFormSchema } from "~/schemas";
import { type BasicLocationFormSchemaType } from "~/types";
import { toFormData } from "~/lib/utils";
import { getInternalRoute } from "~/lib/routes";
import { startStoreAtom } from "~/state/atoms";
import _countries from "~/data/countries.json";

const LocationForm = () => {
  const router = useRouter();
  const { isSignedIn } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { handleBack, store } = useWizard<StartStore>();
  const setStartStore = useSetAtom(startStoreAtom);
  const [state, formAction] = useFormState(onStartFormSubmitAction, {
    message: "",
    success: false,
    error: false,
  });

  useEffect(() => {
    if (state.success) {
      if (state.description) {
        toast.success(state.message, {
          description: state.description,
          richColors: true,
        });
      } else {
        toast.success(state.message, {
          richColors: true,
        });
      }
      // reset the start store
      setStartStore({});
      router.push(state.redirectUrl ?? "/");
    } else if (state.error) {
      const message = state.message || "An error occurred";
      if (state.description) {
        toast.error(message, {
          description: state.description,
          richColors: true,
        });
      } else {
        toast.error(message, {
          richColors: true,
        });
      }
      setIsSubmitting(false);
    }
  }, [state, router, setStartStore]);

  const countries = useMemo(
    () =>
      _countries.map((country) => ({
        id: country.code,
        label: country.name,
      })),
    [],
  );

  const form = useForm<BasicLocationFormSchemaType>({
    resolver: zodResolver(BasicLocationFormSchema),
    defaultValues: {
      location: store?.location,
    },
  });

  const onSubmit = async (data: BasicLocationFormSchemaType) => {
    const payload = {
      ...store,
      ...data,
    };

    if (!isSignedIn) {
      setStartStore(payload);
      const encodedRedirectUrl = encodeURIComponent(window.location.href);
      router.push(
        getInternalRoute("sign_in", null, { redirect_url: encodedRedirectUrl }),
      );
      return;
    }

    setIsSubmitting(true);
    toast("Submitting...", {
      description: "Please wait while we process your request.",
    });

    const formData = toFormData(payload);
    formAction(formData);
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
              required
              placeholder="Select a location..."
              buttonLabel="Select a location..."
              emptyMessage="No location found"
              options={countries.map((c) => ({
                label: c.label,
                value: c.id,
              }))}
            />
          </div>
          <FormIssues issues={state.issues} />
          <div className="my-5 flex flex-row items-center justify-between">
            <WizardBackButton onClick={handleBack} disabled={isSubmitting} />
            <WizardNextButton
              loading={isSubmitting}
              disabled={isSubmitting}
              aria-busy={isSubmitting}
            />
          </div>
        </form>
      </Form>
    </div>
  );
};

export default LocationForm;
