"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import { useFiltersStore } from "@/src/store/filtersStore";
import { useRouter, useSearchParams } from "next/navigation";

export function SortSelect() {
  const { sortBy, setFilter } = useFiltersStore();
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSortChange = (v: string | null) => {
    if (!v) return;
    setFilter("sortBy", v as "publishedAt" | "relevancy" | "popularity");
    const params = new URLSearchParams(searchParams.toString());
    params.set("sortBy", v);
    router.push(`/news?${params.toString()}`);
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-muted-foreground whitespace-nowrap hidden sm:inline-block">
        Sort by:
      </span>
      <Select value={sortBy} onValueChange={handleSortChange}>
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
