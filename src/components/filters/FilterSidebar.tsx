"use client";

import { useFiltersStore } from "@/src/store/filtersStore";
import { useUIStore } from "@/src/store/uiStore";
import { Button } from "@/src/components/ui/button";
import { SourceCheckboxList } from "@/src/components/filters/SourceCheckboxList";
import { DateRangePicker } from "@/src/components/filters/DateRangePicker";
import { LANGUAGES, CATEGORIES, COUNTRIES } from "@/src/lib/constants";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import { Filter, X, Search } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { DateRange } from "react-day-picker";
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import { Input } from "@/src/components/ui/input";
import { Checkbox } from "@/src/components/ui/checkbox";
import { Label } from "@/src/components/ui/label";

export function FilterSidebar({ className }: { className?: string }) {
  const {
    query,
    country,
    language,
    category,
    from,
    to,
    sources,
    isTopHeadlines,
    setFilter,
    resetFilters,
  } = useFiltersStore();
  const { isSidebarOpen, setSidebarOpen } = useUIStore();
  const router = useRouter();

  const handleDateChange = (range: DateRange | undefined) => {
    if (range?.from)
      setFilter("from", format(range.from, "yyyy-MM-dd'T'HH:mm:ssX"));
    else setFilter("from", "");

    if (range?.to) setFilter("to", format(range.to, "yyyy-MM-dd'T'HH:mm:ssX"));
    else setFilter("to", "");
  };

  const dateRange: DateRange | undefined = from
    ? {
        from: new Date(from),
        to: to ? new Date(to) : undefined,
      }
    : undefined;

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 md:w-[260px] transform bg-card border-r shadow-lg md:shadow-none p-5 pb-0 transition-transform duration-200 ease-in-out md:static md:translate-x-0 h-[100dvh] md:h-[calc(100vh-4rem)] flex flex-col",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full",
        className,
      )}
    >
      <div className="flex items-center justify-between md:hidden pb-4 border-b shrink-0">
        <h2 className="text-lg font-semibold flex items-center gap-2 text-foreground">
          <Filter className="h-5 w-5" /> Filters
        </h2>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setSidebarOpen(false)}
        >
          <X className="h-5 w-5" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-6 pr-2 pb-4 pt-4 md:pt-0">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground hidden md:block">
            Filters
          </h3>
          <button
            onClick={resetFilters}
            className="text-xs text-primary hover:underline font-medium"
          >
            Clear All
          </button>
        </div>

        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="top-headlines-mode"
              checked={isTopHeadlines}
              onCheckedChange={(checked) =>
                setFilter("isTopHeadlines", checked === true)
              }
            />
            <Label
              htmlFor="top-headlines-mode"
              className="text-sm font-medium leading-none"
            >
              Top Headlines Mode
            </Label>
          </div>
          <p className="text-[10px] text-muted-foreground">
            Top headlines restricts filtering to Category/Country and ignores
            Sources/Language.
          </p>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-medium text-foreground">Keywords</h4>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="e.g. artificial intelligence"
              className="pl-9 bg-background"
              value={query}
              onChange={(e) => setFilter("query", e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  // Optionally submit here if they hit enter, but instruction mentions "must click apply filter".
                  // We'll let them click apply.
                }
              }}
            />
          </div>
        </div>

        {/* Language — only for /everything endpoint */}
        <div
          className={cn(
            "space-y-3",
            isTopHeadlines && "opacity-40 pointer-events-none",
          )}
        >
          <h4 className="text-sm font-medium text-foreground">Language</h4>
          <Select
            disabled={isTopHeadlines}
            value={language}
            onValueChange={(v) => setFilter("language", v as string)}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Any Language" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Any Language</SelectItem>
              {LANGUAGES.map((lang) => (
                <SelectItem key={lang.value} value={lang.value}>
                  {lang.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Country — only for /top-headlines endpoint */}
        <div
          className={cn(
            "space-y-3",
            !isTopHeadlines && "opacity-40 pointer-events-none",
          )}
        >
          <h4 className="text-sm font-medium text-foreground">Country</h4>
          <Select
            disabled={!isTopHeadlines}
            value={country}
            onValueChange={(v) => setFilter("country", v as string)}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select Country" />
            </SelectTrigger>
            <SelectContent>
              {COUNTRIES.map((c) => (
                <SelectItem key={c.value} value={c.value}>
                  {c.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Category — only for /top-headlines endpoint */}
        <div
          className={cn(
            "space-y-3",
            !isTopHeadlines && "opacity-40 pointer-events-none",
          )}
        >
          <h4 className="text-sm font-medium text-foreground">Category</h4>
          <Select
            disabled={!isTopHeadlines}
            value={category}
            onValueChange={(v) => setFilter("category", v as string)}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Any Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Any Category</SelectItem>
              {CATEGORIES.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3 opacity-90">
          <h4 className="text-sm font-medium text-foreground">Date Range</h4>
          <DateRangePicker
            disabled={isTopHeadlines}
            date={dateRange}
            setDate={handleDateChange}
          />
          <p className="text-[10px] text-muted-foreground">
            Free plan limited to past month.
          </p>
        </div>

        <div
          className={cn(
            "space-y-3",
            isTopHeadlines && "opacity-50 pointer-events-none",
          )}
        >
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-foreground">Sources</h4>
            <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
              Max 20
            </span>
          </div>
          <SourceCheckboxList />
        </div>
      </div>

      <div className="pt-4 pb-4 mt-auto border-t shrink-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <Button
          className="w-full font-bold shadow-md"
          onClick={() => {
            setSidebarOpen(false);

            const params = new URLSearchParams();
            if (query) params.set("q", query);
            if (isTopHeadlines) {
              params.set("isTopHeadlines", "true");
              if (country) params.set("country", country);
              if (category) params.set("category", category);
            } else {
              if (language && language !== "all")
                params.set("language", language);
              if (from) params.set("from", from);
              if (to) params.set("to", to);
              if (sources.length > 0) params.set("sources", sources.join(","));
            }

            // sortBy is managed by SortSelect directly, but we don't have it here. SortSelect should update URL directly.
            // Wait, we can preserve sort by reading window but window isn't reliable. It's better to preserve from store if mapped.
            const sort = useFiltersStore.getState().sortBy;
            if (sort && sort !== "publishedAt") params.set("sortBy", sort);

            router.push(`/news?${params.toString()}`);
          }}
        >
          Apply Filters
        </Button>
      </div>
    </aside>
  );
}
