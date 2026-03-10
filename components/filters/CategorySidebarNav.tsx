'use client';

import { CATEGORIES } from '@/lib/constants';
import { useFiltersStore } from '@/store/filtersStore';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/store/uiStore';

export function CategorySidebarNav() {
  const { category, setFilter } = useFiltersStore();
  const { setSidebarOpen } = useUIStore();

  const handleSelect = (cat: string) => {
    setFilter('category', cat);
    setSidebarOpen(false);
  };

  return (
    <nav className="flex flex-col space-y-1">
      <button
        onClick={() => handleSelect('')}
        className={cn(
          "flex items-center justify-start rounded-md px-3 py-2 text-sm font-medium transition-colors w-full text-left",
          !category 
            ? "bg-primary text-primary-foreground shadow" 
            : "text-muted-foreground hover:bg-muted hover:text-foreground"
        )}
      >
        All News
      </button>
      {CATEGORIES.map((cat) => (
        <button
          key={cat.value}
          onClick={() => handleSelect(cat.value)}
          className={cn(
            "flex items-center justify-start rounded-md px-3 py-2 text-sm font-medium transition-colors w-full text-left",
            category === cat.value
              ? "bg-primary text-primary-foreground shadow"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
        >
          {cat.label}
        </button>
      ))}
    </nav>
  );
}
