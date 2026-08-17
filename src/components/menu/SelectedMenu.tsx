import { Utensils, X } from "lucide-react";
import type { SelectedItem } from "../../types/menu";

type GroupedSelection = Record<string, Record<string, SelectedItem[]>>;

type Props = {
  groupedSelection: GroupedSelection;
  selectedCount: number;
  onRemove: (item: string, category: string, subcategory?: string) => void;
  onRequest: () => void;
};

export function SelectedMenu({
  groupedSelection,
  selectedCount,
  onRemove,
  onRequest,
}: Props) {
  return (
    <aside className="panel-carved h-fit rounded-lg p-5 lg:sticky lg:top-24">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl text-primary">Your Menu</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Your selections appear here.
          </p>
        </div>

        <span className="rounded-full border border-secondary/50 px-3 py-1 text-xs">
          {selectedCount}
        </span>
      </div>

      {selectedCount === 0 ? (
        <div className="mt-8 rounded-md border border-dashed border-border p-6 text-center">
          <Utensils className="mx-auto h-7 w-7 text-muted-foreground" />
          <p className="mt-3 text-sm text-muted-foreground">
            Your menu is empty.
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Open a category and select the dishes you want.
          </p>
        </div>
      ) : (
        <div className="mt-5 max-h-[55vh] space-y-5 overflow-y-auto pr-1">
          {Object.entries(groupedSelection).map(
            ([category, subcategories]) => (
              <div key={category}>
                <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                  {category}
                </h3>

                <div className="mt-2 space-y-2">
                  {Object.entries(subcategories).map(
                    ([subcategory, items]) => (
                      <div key={subcategory}>
                        {subcategory !== "__items" && (
                          <p className="mb-1 mt-3 text-[11px] text-muted-foreground">
                            {subcategory}
                          </p>
                        )}

                        <div className="space-y-1.5">
                          {items.map((item) => (
                            <div
                              key={`${item.category}::${item.subcategory ?? ""}::${item.name}`}
                              className="flex items-center justify-between gap-2 rounded-md bg-background/70 px-3 py-2"
                            >
                              <span className="min-w-0 flex-1 truncate text-sm">
                                {item.name}
                              </span>

                              <button
                                type="button"
                                onClick={() =>
                                  onRemove(
                                    item.name,
                                    item.category,
                                    item.subcategory,
                                  )
                                }
                                className="grid h-6 w-6 shrink-0 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                                aria-label={`Remove ${item.name}`}
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    ),
                  )}
                </div>
              </div>
            ),
          )}
        </div>
      )}

      {selectedCount > 0 && (
        <>
          <div className="brass-rule my-5" />

          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Total dishes</span>
            <span className="font-medium text-primary">
              {selectedCount}
            </span>
          </div>

          <button
            type="button"
            onClick={onRequest}
            className="mt-5 w-full rounded-md border-2 border-secondary bg-primary px-5 py-3 font-display text-base text-primary-foreground transition-transform hover:scale-[1.01]"
          >
            Send Catering Request
          </button>
        </>
      )}
    </aside>
  );
}
