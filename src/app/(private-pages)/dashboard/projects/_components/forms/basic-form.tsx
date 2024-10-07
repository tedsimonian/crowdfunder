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
  FormInput,
  FormIssues,
  FormSelect,
  FormTextArea,
} from "~/components/form";

import { BasicFormSchema } from "~/schemas";
import { useProjectStore } from "~/state/project/project-store";
import { onBasicFormSaveAction } from "../../_actions/on-basic-form-save-action";
import { UploadDropzone } from "~/lib/uploadthing";
import { type BasicFormSchemaType } from "~/types";
import { toFormData } from "~/lib/utils";

import { categories as _categories } from "~/data/categories";
import _countries from "~/data/countries.json";

const BasicForm = () => {
  const { basic, project } = useProjectStore();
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
      description: basic.description,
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
      setIsSubmitting(false);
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

    const payload = {
      ...basic,
      ...data,
    };

    updateAll(payload);
    updateProgress("basic", 100);

    toast("Saving...", {
      description: "Please wait while we save your progress.",
    });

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
              disabled
              name="title"
              label="Title"
              placeholder="Enter your title"
            />
            <FormInput
              control={form.control}
              disabled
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
          <div className="grid grid-cols-1 gap-4">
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

          <FormItem>
            <FormLabel>Image</FormLabel>
            <FormControl>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <UploadDropzone
                  endpoint="imageUploader"
                  onClientUploadComplete={(res) => {
                    // Do something with the response
                    console.log("Files: ", res);
                    updateImage(res?.[0]?.url);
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
                  onUploadBegin={() => {
                    toast("Uploading...", {
                      description: "Please wait while we upload your image.",
                    });
                  }}
                />
                <Image
                  alt="Image Preview"
                  src={basic.image ?? ""}
                  width={100}
                  height={100}
                />
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
          <div className="grid grid-cols-1 gap-4">
            <FormTextArea
              control={form.control}
              required
              name="description"
              label="Description"
              placeholder="Enter your description"
            />
          </div>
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
