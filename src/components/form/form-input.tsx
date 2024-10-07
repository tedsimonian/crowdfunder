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
import { Input } from "~/components/ui/input";

import { type ReactHookFormControlProps } from "~/types";

type FormInputProps<T extends FieldValues> = ReactHookFormControlProps<T>;

const FormInput = <T extends FieldValues>(props: FormInputProps<T>) => {
  const { control, name, label, placeholder, description, required, disabled } =
    props;

  return (
    <FormField
      control={control}
      disabled={disabled}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{`${label}${required ? "*" : ""}`}</FormLabel>
          <FormControl>
            <Input disabled={disabled} placeholder={placeholder} {...field} />
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default FormInput;
