// Custom type guard for Arrays of specific lengths
// prevents accessing indexes out of the boundaries.
export type Tuple<
  T,
  N extends number,
  R extends T[] = [],
> = R["length"] extends N ? R : Tuple<T, N, [T, ...R]>;

export type FormActionState<TFormFields> = {
  message: string;
  description?: string;
  success: boolean;
  error?: boolean;
  redirectUrl?: string;
  fields?: TFormFields;
  issues?: string[];
};
