"use client";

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

import { type ReactHookFormControlProps } from "./types";

type FormCurrencyInputProps = ReactHookFormControlProps;

const FormCurrencyInput = (props: FormCurrencyInputProps) => {
  const { control, name, label, placeholder, description } = props;

  return (
    <FormField
      control={control}
      name={name}
      render={({ field: { onChange, ...field } }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <NumericFormat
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
          <FormDescription>{description}</FormDescription>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default FormCurrencyInput;
