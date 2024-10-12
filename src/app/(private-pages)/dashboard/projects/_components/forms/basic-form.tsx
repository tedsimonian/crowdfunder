"use client";

import { useEffect, useMemo, useState } from "react";
import { useFormState } from "react-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import Image from "next/image";

import { Button } from "~/components/ui/button";
import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import {
  FormCombobox,
  FormDatePicker,
  FormInput,
  FormIssues,
  FormSelect,
  FormTextArea,
} from "~/components/form";
import ImageSkeleton from "~/components/skeletons/image-skeleton";

import { BasicFormSchema } from "~/schemas";
import { useProjectStoreContext } from "~/app/(private-pages)/dashboard/_hooks/use-project-store-context";
import { onBasicFormSaveAction } from "../../_actions/on-basic-form-save-action";
import { UploadDropzone } from "~/lib/uploadthing";
import { type BasicFormSchemaType } from "~/types";
import { toFormData } from "~/lib/utils";

import { categories as _categories } from "~/data/categories";
import _countries from "~/data/countries.json";

const BasicForm = () => {
  const { basic, project } = useProjectStoreContext((state) => state);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { updateProgress } = project;
  const { updateAll, updateImage } = basic;

  const [state, formAction] = useFormState(onBasicFormSaveAction, {
    message: "",
    success: false,
    error: false,
  });

  const form = useForm<BasicFormSchemaType>({
    resolver: zodResolver(BasicFormSchema),
    defaultValues: {
      title: basic.title,
      description: basic.description ?? "",
      subtitle: basic.subtitle ?? "",
      category: basic.category,
      subcategory: basic.subcategory,
      location: basic.location,
      campaignEndDate: basic.campaignEndDate,
    },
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
    }
    setIsSubmitting(false);
    toast.dismiss();
  }, [state]);
  const categories = _categories;

  const watchCategory = form.watch("category");
  const subcategories =
    categories.find((c) => c.id === watchCategory)?.subcategories ?? [];

  const countries = useMemo(
    () =>
      _countries.map((country) => ({
        id: country.code,
        label: country.name,
      })),
    [],
  );

  const onSubmit = async (data: BasicFormSchemaType) => {
    setIsSubmitting(true);

    const toastId = toast("Saving...", {
      description: "Please wait while we save your progress.",
    });

    const payload = {
      ...data,
      id: project.id,
      toastId,
    };

    updateAll(payload);
    updateProgress("basic", 100);

    const formData = toFormData(payload);
    formAction(formData);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormInput
              control={form.control}
              name="title"
              label="Title"
              placeholder="Enter your title"
              required
            />
            <FormInput
              control={form.control}
              name="subtitle"
              label="Subtitle"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormSelect
              control={form.control}
              required
              name="category"
              label="Category"
              placeholder="Select your category"
              options={categories.map((c) => ({
                label: c.label,
                value: c.id,
              }))}
            />
            <FormSelect
              control={form.control}
              disabled={!watchCategory}
              name="subcategory"
              label="Subcategory"
              required
              placeholder="Select a subcategory..."
              options={subcategories.map((s) => ({
                label: s.label,
                value: s.id,
              }))}
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
            <FormDatePicker
              control={form.control}
              name="campaignEndDate"
              label="Campaign End Date"
              required
              minDate={new Date()}
            />
          </div>
          <div className="grid grid-cols-1 gap-4">
            <FormTextArea
              control={form.control}
              required
              name="description"
              label="Description"
              placeholder="Enter your description"
            />
          </div>
          <FormItem>
            <FormLabel>Image</FormLabel>
            <FormControl>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <UploadDropzone
                  appearance={{
                    container: {
                      marginTop: 0,
                    },
                  }}
                  endpoint="projectEditBasicImage"
                  input={{ projectId: project.id }}
                  onUploadBegin={() => {
                    toast("Uploading...", {
                      description: "Please wait while we upload your image.",
                    });
                  }}
                  onClientUploadComplete={(res) => {
                    // Do something with the response
                    console.log("Files: ", res);
                    updateImage({
                      url: res?.[0]?.url ?? "",
                    });
                    toast.success("Upload Completed", {
                      description: "Your image has been uploaded.",
                      richColors: true,
                    });
                  }}
                  onUploadError={(error: Error) => {
                    // Do something with the error.
                    toast.error("Upload Failed", {
                      description: error.message,
                      richColors: true,
                    });
                  }}
                />
                {basic.image ? (
                  <div className="relative h-full w-full">
                    <Image
                      src={basic.image.url}
                      alt="Image Preview"
                      fill
                      style={{ objectFit: "contain" }}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                ) : (
                  <ImageSkeleton />
                )}
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        </div>
        <FormIssues issues={state.issues} />
        <div className="mt-8 flex items-center justify-end gap-4">
          <Button
            type="submit"
            className="justify-self-end"
            disabled={isSubmitting}
          >
            Save Basic Info
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default BasicForm;
