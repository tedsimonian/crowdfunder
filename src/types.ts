import { type projects, type ProjectStatus } from "./server/db/schema";

// Custom type guard for Arrays of specific lengths
// prevents accessing indexes out of the boundaries.
export type Tuple<
  T,
  N extends number,
  R extends T[] = [],
> = R["length"] extends N ? R : Tuple<T, N, [T, ...R]>;

export type DynamicPageProps<T extends Record<string, string | string[]>> = {
  params: T;
};

// Add event types here...
export type VALID_ANALYTIC_EVENTS = {
  "Image Uploaded": {
    url: string;
    userId: string;
  };
};

export type ActionState = {
  message: string;
  description?: string;
  success: boolean;
  error?: boolean;
  toastId?: string | number;
  redirectUrl?: string;
};

export type FormActionState<TFormFields> = ActionState & {
  fields?: TFormFields;
  issues?: string[];
};

export type Project = typeof projects.$inferSelect; // return type when queried
export type NewProject = Omit<typeof projects.$inferInsert, "slug" | "userId">; // insert type
export type ProjectStatusType =
  (typeof ProjectStatus)[keyof typeof ProjectStatus];
