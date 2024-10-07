"use client";

import { type FieldValues } from "react-hook-form";

import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import { Textarea } from "~/components/ui/textarea";

import { type ReactHookFormControlProps } from "~/types";

type FormTextAreaProps<T extends FieldValues> = ReactHookFormControlProps<T>;

const FormTextArea = <T extends FieldValues>(props: FormTextAreaProps<T>) => {
  const { control, name, label, placeholder, description, required, disabled } =
    props;

  return (
    <FormField
      control={control}
      name={name}
      disabled={disabled}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{`${label}${required ? "*" : ""}`}</FormLabel>
          <FormControl>
            <Textarea
              disabled={disabled}
              placeholder={placeholder}
              {...field}
            />
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default FormTextArea;
