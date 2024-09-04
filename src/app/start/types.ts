export type Store<T> = {
  title: string;
  subtitle?: string;
  category: CategoryType;
  subcategory: SubcategoryType;
  location: OptionObjectType<T>;
};

export type CategoryType = {
  id: string;
  name: string;
  value: string;
  enabled: boolean;
  color: string;
  subcategories: Array<SubcategoryType>;
};

export type SubcategoryType = {
  id: string;
  name: string;
  value: string;
  color: string;
  enabled: boolean;
};

export type OptionObjectType<T> = {
  id: string;
  name: string;
  value: T;
  enabled?: boolean;
};
