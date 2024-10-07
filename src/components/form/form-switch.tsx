"use client";

import { type FieldValues } from "react-hook-form";

import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
} from "~/components/ui/form";

import { type ReactHookFormControlProps } from "~/types";
import { Switch } from "../ui/switch";

type FormSwitchProps<T extends FieldValues> = Omit<
  ReactHookFormControlProps<T>,
  "placeholder"
>;

const FormSwitch = <T extends FieldValues>(props: FormSwitchProps<T>) => {
  const { control, name, label, description, required, disabled } = props;

  return (
    <FormField
      control={control}
      name={name}
      disabled={disabled}
      render={({ field }) => (
        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
          <div className="space-y-0.5">
            <FormLabel className="text-base">{`${label}${required ? "*" : ""}`}</FormLabel>
            {description && <FormDescription>{description}</FormDescription>}
          </div>
          <FormControl>
            <Switch
              disabled={disabled}
              checked={field.value as boolean | undefined}
              onCheckedChange={field.onChange}
            />
          </FormControl>
        </FormItem>
      )}
    />
  );
};

export default FormSwitch;
