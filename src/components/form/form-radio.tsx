"use client";

import { type FieldValues } from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import { RadioGroupItem } from "~/components/ui/radio-group";

import { type ReactHookFormControlProps } from "~/types";

type FormRadioProps<T extends FieldValues> = Omit<
  ReactHookFormControlProps<T>,
  "placeholder"
>;

const FormRadio = <T extends FieldValues>(props: FormRadioProps<T>) => {
  const { control, name, label, description, required, disabled } = props;

  return (
    <FormField
      control={control}
      name={name}
      disabled={disabled}
      render={({ field }) => (
        <FormItem className="space-y-3">
          <FormLabel>{`${label}${required ? "*" : ""}`}</FormLabel>
          <FormControl>
            <FormItem className="flex items-center space-x-3 space-y-0">
              <FormControl>
                <RadioGroupItem disabled={disabled} {...field} />
              </FormControl>
              {description && (
                <FormLabel className="font-normal">{description}</FormLabel>
              )}
            </FormItem>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default FormRadio;
