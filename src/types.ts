// Custom type guard for Arrays of specific lengths
// prevents accessing indexes out of the boundaries.
export type Tuple<
  T,
  N extends number,
  R extends T[] = [],
> = R["length"] extends N ? R : Tuple<T, N, [T, ...R]>;

export type DynamicPageProps<T extends Record<string, string>> = {
  params: T;
};

// Add event types here...
export type VALID_ANALYTIC_EVENTS = {
  "Image Uploaded": {
    url: string;
    userId: string;
  };
};

export type FormActionState<TFormFields> = {
  message: string;
  description?: string;
  success: boolean;
  error?: boolean;
  redirectUrl?: string;
  fields?: TFormFields;
  issues?: string[];
};
