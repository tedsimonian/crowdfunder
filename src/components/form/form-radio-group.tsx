"use client";

import { type FieldValues } from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import { RadioGroup, RadioGroupItem } from "~/components/ui/radio-group";

import { type ReactHookFormControlProps } from "~/types";

type RadioOption = {
  label: string;
  value: string;
};

type FormRadioGroupProps<T extends FieldValues> = {
  options: RadioOption[];
} & Omit<ReactHookFormControlProps<T>, "placeholder" | "description">;

const RadioItem = (props: RadioOption) => {
  const { label, value } = props;
  return (
    <FormItem className="flex items-center space-x-3 space-y-0">
      <FormControl>
        <RadioGroupItem value={value} />
      </FormControl>
      <FormLabel className="font-normal">{label}</FormLabel>
    </FormItem>
  );
};
const FormRadioGroup = <T extends FieldValues>(
  props: FormRadioGroupProps<T>,
) => {
  const { control, name, label, options, required, disabled } = props;

  return (
    <FormField
      control={control}
      name={name}
      disabled={disabled}
      render={({ field }) => (
        <FormItem className="space-y-3">
          <FormLabel>{`${label}${required ? "*" : ""}`}</FormLabel>
          <FormControl>
            <RadioGroup
              disabled={disabled}
              onValueChange={field.onChange}
              defaultValue={field.value as string | undefined}
              className="flex flex-col space-y-1"
            >
              {options.map((option) => (
                <RadioItem key={option.value} {...option} />
              ))}
            </RadioGroup>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default FormRadioGroup;
