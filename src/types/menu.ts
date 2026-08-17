export type MenuItems = string[];

export type MenuCategory = {
  [subcategory: string]: string[];
};

export type MenuValue =
  | MenuItems
  | MenuCategory;

export type MenuData = {
  [category: string]: MenuValue;
};

export type SelectedItem = {
  name: string;
  category: string;
  subcategory?: string;
};

export type Selection =
  Record<string, SelectedItem>;