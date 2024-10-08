"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { Textarea } from "~/components/ui/textarea";
import { Button } from "~/components/ui/button";

import { useProjectStoreContext } from "~/app/(private-pages)/dashboard/_hooks/use-project-store-context";

const basicSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  subtitle: z.string().nullable().optional(),
  category: z.string().optional(),
  subcategory: z.string().optional(),
  location: z.string().optional(),
  image: z.any().optional(),
  campaignEndDate: z.date().nullable().optional(),
});

const MilestonesForm = () => {
  const { basic, project } = useProjectStoreContext((state) => state);
  const { updateProgress } = project;
  const { updateAll } = basic;

  const form = useForm<z.infer<typeof basicSchema>>({
    resolver: zodResolver(basicSchema),
    defaultValues: basic,
  });

  const onSubmit = async (data: z.infer<typeof basicSchema>) => {
    updateAll(data);
    updateProgress("basic", 100);
    // Here you would typically call a server action to save the data
    // For example: await saveBasicInfo(data)
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="Project title" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea placeholder="Project description" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {/* Add more form fields for subtitle, category, subcategory, location, image, and campaignEndDate */}
        <Button type="submit">Save Basic Info</Button>
      </form>
    </Form>
  );
};

export default MilestonesForm;
