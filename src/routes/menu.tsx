import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import menuData from "../data/menu.json";

import { MenuHeader } from "../components/menu/MenuHeader";
import { MenuSearch } from "../components/menu/MenuSearch";
import { MenuStartOptions } from "../components/menu/MenuStartOptions";
import { MenuCategory } from "../components/menu/MenuCategory";
import { SelectedMenu } from "../components/menu/SelectedMenu";
import { CateringRequestModal } from "../components/menu/CateringRequestModal";
import { useMenuBuilder } from "../hooks/useMenuBuilder";
import type { MenuData } from "../types/menu";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Build Your Menu — Sree Pavan Caterers" },
      {
        name: "description",
        content:
          "Build your own catering menu by selecting dishes from our collection.",
      },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const [modalOpen, setModalOpen] = useState(false);

  const {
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
  } = useMenuBuilder(menuData as MenuData);

  return (
    <div className="stone-wash min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <MenuHeader />

        <MenuStartOptions
          onBasicMenu={startWithBasicMenu}
          onStartEmpty={startEmpty}
        />

        <MenuSearch value={search} onChange={setSearch} />

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.35fr_0.85fr]">
          <main className="panel-carved rounded-lg p-4 sm:p-5">
            <div className="mb-5">
              <h2 className="text-xl text-primary">
                Choose Your Dishes
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Select as many dishes as you need.
              </p>
            </div>

            <div className="space-y-3">
              {filteredCategories.map(([category, value]) => (
                <MenuCategory
                  key={category}
                  category={category}
                  value={value}
                  isOpen={openCategories.includes(category)}
                  openSubcategories={openSubcategories}
                  selected={selected}
                  selectedCount={Object.values(selected).filter(
                    (item) => item.category === category,
                  ).length}
                  onToggle={() => toggleCategory(category)}
                  onSubcategoryToggle={toggleSubcategory}
                  onItemToggle={toggleItem}
                />
              ))}
            </div>
          </main>

          <SelectedMenu
            groupedSelection={groupedSelection}
            selectedCount={selectedCount}
            onRemove={toggleItem}
            onRequest={() => setModalOpen(true)}
          />
        </div>
      </div>

      <CateringRequestModal
        selected={selected}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
