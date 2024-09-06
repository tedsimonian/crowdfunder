import { type Control, type FieldValues, type Path } from "react-hook-form";

export type ReactHookFormControlProps<T extends FieldValues> = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<T, any>;
  name: Path<T>;
  label: string;
  required?: boolean;
  placeholder: string;
  description?: string | null;
};
