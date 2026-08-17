import { Check } from "lucide-react";
import type { Selection } from "../../types/menu";

type Props = {
  items: string[];
  category: string;
  subcategory?: string;
  selected: Selection;
  onToggle: (item: string, category: string, subcategory?: string) => void;
};

function createItemKey(
  category: string,
  subcategory: string | undefined,
  item: string,
) {
  return [category, subcategory, item].filter(Boolean).join("::");
}

export function DishList({
  items,
  category,
  subcategory,
  selected,
  onToggle,
}: Props) {
  return (
    <div className="grid gap-1 p-1 sm:grid-cols-2">
      {items.map((item) => {
        const key = createItemKey(category, subcategory, item);
        const isSelected = Boolean(selected[key]);

        return (
          <label
            key={key}
            className={`flex cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 transition ${
              isSelected ? "bg-primary/10" : "hover:bg-background"
            }`}
          >
            <input
              type="checkbox"
              checked={isSelected}
              onChange={() => onToggle(item, category, subcategory)}
              className="h-4 w-4 shrink-0 accent-[var(--crimson)]"
            />
            <span
              className={`min-w-0 flex-1 text-sm ${
                isSelected ? "font-medium text-primary" : ""
              }`}
            >
              {item}
            </span>
            {isSelected && (
              <Check className="h-4 w-4 shrink-0 text-secondary" />
            )}
          </label>
        );
      })}
    </div>
  );
}
