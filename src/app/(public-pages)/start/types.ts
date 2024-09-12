export type StartStore = {
  title: string;
  subtitle?: string;
  category: string;
  subcategory: string;
  location: string;
};

export type OptionObjectType<T> = {
  id: string;
  name: string;
  value: T;
  enabled?: boolean;
};
