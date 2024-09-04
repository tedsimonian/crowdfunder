export type StartStore = {
  title: string;
  subtitle?: string;
  category: string;
  subcategory: string;
  location: string;
};

export type CategoryBase = {
  id: string;
  label: string;
};

export type CategoryType = CategoryBase & {
  enabled: boolean;
  color: string;
  subcategories: Array<SubcategoryType>;
};

export type SubcategoryType = CategoryBase & {
  color: string;
  enabled: boolean;
};

export type OptionObjectType<T> = {
  id: string;
  name: string;
  value: T;
  enabled?: boolean;
};
