import { useMemo, useState } from "react";
import type {
  MenuCategory,
  MenuData,
  Selection,
  SelectedItem,
} from "../types/menu";
import { BASIC_MENU } from "../data/basicMenu";

function createItemKey(
  category: string,
  subcategory: string | undefined,
  item: string,
) {
  return [category, subcategory, item].filter(Boolean).join("::");
}

export function useMenuBuilder(menuData: MenuData) {
  const [selected, setSelected] = useState<Selection>({});
  const [openCategories, setOpenCategories] = useState<string[]>([]);
  const [openSubcategories, setOpenSubcategories] = useState<string[]>([]);
  const [search, setSearch] = useState("");

  const categories = Object.entries(menuData);
  const entries = Object.entries(selected);
  const selectedCount = entries.length;

  const toggleCategory = (category: string) => {
    setOpenCategories((previous) =>
      previous.includes(category)
        ? previous.filter((item) => item !== category)
        : [...previous, category],
    );
  };

  const toggleSubcategory = (key: string) => {
    setOpenSubcategories((previous) =>
      previous.includes(key)
        ? previous.filter((item) => item !== key)
        : [...previous, key],
    );
  };

  const toggleItem = (
    item: string,
    category: string,
    subcategory?: string,
  ) => {
    const key = createItemKey(category, subcategory, item);

    setSelected((previous) => {
      const next = { ...previous };

      if (next[key]) {
        delete next[key];
      } else {
        next[key] = { name: item, category, subcategory };
      }

      return next;
    });
  };

  const startWithBasicMenu = () => {
    const next: Selection = {};

    for (const path of BASIC_MENU) {
      const category = path[0];
      const item = path[path.length - 1];
      const subcategory = path.length === 3 ? path[1] : undefined;
      const key = createItemKey(category, subcategory, item);

      next[key] = { name: item, category, subcategory };
    }

    setSelected(next);
    setOpenCategories([...new Set(BASIC_MENU.map((item) => item[0]))]);
    setOpenSubcategories([
      ...new Set(
        BASIC_MENU
          .filter((item) => item.length === 3)
          .map((item) => `${item[0]}::${item[1]}`),
      ),
    ]);
  };

  const startEmpty = () => {
    setSelected({});
    setOpenCategories([]);
    setOpenSubcategories([]);
  };

  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return categories;

    return categories
      .map(([category, value]) => {
        if (Array.isArray(value)) {
          return [
            category,
            value.filter((item) => item.toLowerCase().includes(query)),
          ] as [string, string[]];
        }

        const filtered: MenuCategory = {};

        Object.entries(value).forEach(([subcategory, items]) => {
          const matching = items.filter((item) =>
            item.toLowerCase().includes(query),
          );

          if (matching.length > 0) filtered[subcategory] = matching;
        });

        return [category, filtered] as [string, MenuCategory];
      })
      .filter(([, value]) =>
        Array.isArray(value) ? value.length > 0 : Object.keys(value).length > 0,
      );
  }, [categories, search]);

  const groupedSelection = useMemo(() => {
    const grouped: Record<string, Record<string, SelectedItem[]>> = {};

    entries.forEach(([, item]) => {
      if (!grouped[item.category]) grouped[item.category] = {};

      const group = item.subcategory ?? "__items";

      if (!grouped[item.category][group]) {
        grouped[item.category][group] = [];
      }

      grouped[item.category][group].push(item);
    });

    return grouped;
  }, [selected]);

  return {
    selected,
    selectedCount,
    search,
    setSearch,
    filteredCategories,
    groupedSelection,
    openCategories,
    openSubcategories,
    toggleCategory,
    toggleSubcategory,
    toggleItem,
    startWithBasicMenu,
    startEmpty,
  };
}
