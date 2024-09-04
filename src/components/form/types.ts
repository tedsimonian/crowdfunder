import { type Control, type FieldValues } from "react-hook-form";

export type ReactHookFormControlProps = {
  control: Control<FieldValues, object>;
  name: string;
  label: string;
  placeholder: string;
  description: string;
  message: string;
};
