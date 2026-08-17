import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Utensils } from "lucide-react";
import type {
  MenuCategory as MenuCategoryType,
  Selection,
} from "../../types/menu";import { DishList } from "./DishList";
import { MenuSubcategory } from "./MenuSubcategory";

type Props = {
  category: string;
  value: string[] | MenuCategoryType;
  isOpen: boolean;
  openSubcategories: string[];
  selected: Selection;
  selectedCount: number;
  onToggle: () => void;
  onSubcategoryToggle: (key: string) => void;
  onItemToggle: (item: string, category: string, subcategory?: string) => void;
};

export function MenuCategory({
  category,
  value,
  isOpen,
  openSubcategories,
  selected,
  selectedCount,
  onToggle,
  onSubcategoryToggle,
  onItemToggle,
}: Props) {
  const hasSubcategories = !Array.isArray(value);

  const dishCount = Array.isArray(value)
    ? value.length
    : Object.values(value).flat().length;

  return (
    <div className="overflow-hidden rounded-md border border-border bg-background/60">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left transition hover:bg-background"
      >
        <span className="flex min-w-0 items-center gap-3">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-primary/10">
            <Utensils className="h-4 w-4 text-primary" />
          </span>
          <span>
            <span className="block font-display text-base text-primary">
              {category}
            </span>
            <span className="mt-0.5 block text-xs text-muted-foreground">
              {dishCount} dishes
            </span>
          </span>
          {selectedCount > 0 && (
            <span className="rounded-full bg-secondary px-2 py-0.5 text-[11px] text-secondary-foreground">
              {selectedCount}
            </span>
          )}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="border-t border-border/70 p-3">
              {!hasSubcategories ? (
                <DishList
                  items={value}
                  category={category}
                  selected={selected}
                  onToggle={onItemToggle}
                />
              ) : (
                <div className="space-y-3">
                  {Object.entries(value).map(([subcategory, items]) => {
                    const key = `${category}::${subcategory}`;

                    const subSelected = Object.values(selected).filter(
                      (item) =>
                        item.category === category &&
                        item.subcategory === subcategory,
                    ).length;

                    return (
                      <MenuSubcategory
                        key={subcategory}
                        category={category}
                        subcategory={subcategory}
                        items={items}
                        isOpen={openSubcategories.includes(key)}
                        selected={selected}
                        selectedCount={subSelected}
                        onToggle={() => onSubcategoryToggle(key)}
                        onItemToggle={onItemToggle}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
