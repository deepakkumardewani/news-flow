'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useFiltersStore } from "@/store/filtersStore"

export function SortSelect() {
  const { sortBy, setFilter } = useFiltersStore();

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-muted-foreground whitespace-nowrap hidden sm:inline-block">Sort by:</span>
      <Select value={sortBy} onValueChange={(v) => setFilter('sortBy', v as "publishedAt" | "relevancy" | "popularity")}>
        <SelectTrigger className="w-[160px] h-9">
          <SelectValue placeholder="Sort by" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="publishedAt">Date (Newest)</SelectItem>
          <SelectItem value="relevancy">Relevancy</SelectItem>
          <SelectItem value="popularity">Popularity</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
