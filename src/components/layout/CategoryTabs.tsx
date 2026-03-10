"use client";

import { CATEGORIES } from "@/src/lib/constants";
import { cn } from "@/src/lib/utils";
import { useFiltersStore } from "@/src/store/filtersStore";
import { ScrollArea, ScrollBar } from "@/src/components/ui/scroll-area";

export function CategoryTabs() {
  const { category, setFilter } = useFiltersStore();

  return (
    <div className="w-full border-b mb-6">
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex w-max space-x-1 p-2">
          <button
            onClick={() => setFilter("category", "")}
            className={cn(
              "px-4 py-2 text-sm font-medium rounded-full transition-colors",
              !category
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            All Headlines
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setFilter("category", cat.value)}
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-full transition-colors",
                category === cat.value
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
        <ScrollBar orientation="horizontal" className="invisible" />
      </ScrollArea>
    </div>
  );
}
