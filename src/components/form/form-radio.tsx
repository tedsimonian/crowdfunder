"use client";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import { RadioGroupItem } from "~/components/ui/radio-group";

import { type ReactHookFormControlProps } from "./types";

type FormRadioProps = Omit<ReactHookFormControlProps, "placeholder">;

const FormRadio = (props: FormRadioProps) => {
  const { control, name, label, description } = props;

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="space-y-3">
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <FormItem className="flex items-center space-x-3 space-y-0">
              <FormControl>
                <RadioGroupItem {...field} />
              </FormControl>
              <FormLabel className="font-normal">{description}</FormLabel>
            </FormItem>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default FormRadio;
