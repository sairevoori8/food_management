import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { DishList } from "./DishList";
import type { Selection } from "../../types/menu";

type Props = {
  category: string;
  subcategory: string;
  items: string[];
  isOpen: boolean;
  selected: Selection;
  selectedCount: number;
  onToggle: () => void;
  onItemToggle: (item: string, category: string, subcategory?: string) => void;
};

export function MenuSubcategory({
  category,
  subcategory,
  items,
  isOpen,
  selected,
  selectedCount,
  onToggle,
  onItemToggle,
}: Props) {
  return (
    <div className="overflow-hidden rounded-md border border-border/70">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-3 px-3 py-3 text-left"
      >
        <span className="flex items-center gap-2">
          <span className="font-display text-sm text-primary">
            {subcategory}
          </span>
          {selectedCount > 0 && (
            <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] text-secondary-foreground">
              {selectedCount}
            </span>
          )}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-muted-foreground transition-transform ${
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
            transition={{ duration: 0.18 }}
            className="overflow-hidden"
          >
            <DishList
              items={items}
              category={category}
              subcategory={subcategory}
              selected={selected}
              onToggle={onItemToggle}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
