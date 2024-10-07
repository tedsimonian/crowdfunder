"use client";

import { type FieldValues } from "react-hook-form";
import { NumericFormat } from "react-number-format";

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

type FormCurrencyInputProps<T extends FieldValues> =
  ReactHookFormControlProps<T>;

const FormCurrencyInput = <T extends FieldValues>(
  props: FormCurrencyInputProps<T>,
) => {
  const { control, name, label, placeholder, description, required, disabled } =
    props;

  return (
    <FormField
      control={control}
      name={name}
      disabled={disabled}
      render={({ field: { onChange, ...field } }) => (
        <FormItem>
          <FormLabel>{`${label}${required ? "*" : ""}`}</FormLabel>
          <FormControl>
            <NumericFormat
              disabled={disabled}
              placeholder={placeholder}
              thousandSeparator={true}
              fixedDecimalScale={true}
              decimalScale={2}
              onValueChange={(c) => {
                onChange(c.floatValue);
              }}
              customInput={Input}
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

export default FormCurrencyInput;
