import { type z } from "zod";
import { type Control, type FieldValues, type Path } from "react-hook-form";

import {
  type BasicTitleFormSchema,
  type BasicCategoryFormSchema,
  type BasicLocationFormSchema,
  type BasicOtherFormSchema,
  type BasicFormSchema,
} from "./schemas";
import {
  type projects,
  type ProjectStatus,
  type BudgetPhase,
} from "./server/db/schema";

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

export type ReactHookFormControlProps<T extends FieldValues> = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<T, any>;
  name: Path<T>;
  label: string;
  required?: boolean;
  placeholder?: string;
  description?: string | null;
  disabled?: boolean;
  readOnly?: boolean;
};

export type OptionObjectType<T> = {
  id: string;
  name: string;
  value: T;
  enabled?: boolean;
};

export type Project = typeof projects.$inferSelect; // return type when queried
export type NewProject = Omit<typeof projects.$inferInsert, "slug" | "userId">; // insert type
export type ProjectStatusType =
  (typeof ProjectStatus)[keyof typeof ProjectStatus];

export type BudgetPhaseType = (typeof BudgetPhase)[keyof typeof BudgetPhase];

export type Budget = {
  id?: string;
  category: string;
  description?: string;
  phase: BudgetPhaseType;
  estimatedCost: number;
  currency: string;
};

export type Milestone = {
  id?: string;
  title: string;
  description: string | null;
  deliveryDate: Date | null;
};

export type Shipping = "NO_SHIPPING" | "SPECIFIC_COUNTRIES" | "ANYWHERE";

export type RewardItem = {
  id?: string;
  title: string;
  quantity: number;
};

export type Reward = {
  id?: string;
  title: string;
  amount: number;
  description: string | null;
  items?: Array<RewardItem>;
  shipping: Shipping;
  estimatedDelivery: Date | null;
  quantity: number;
};

export type BasicTitleFormSchemaType = z.infer<typeof BasicTitleFormSchema>;
export type BasicCategoryFormSchemaType = z.infer<
  typeof BasicCategoryFormSchema
>;
export type BasicLocationFormSchemaType = z.infer<
  typeof BasicLocationFormSchema
>;
export type BasicOtherFormSchemaType = z.infer<typeof BasicOtherFormSchema>;
export type BasicFormSchemaType = z.infer<typeof BasicFormSchema>;
