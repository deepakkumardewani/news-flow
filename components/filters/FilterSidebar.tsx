'use client';

import { useFiltersStore } from '@/store/filtersStore';
import { useUIStore } from '@/store/uiStore';
import { Button } from '@/components/ui/button';
import { SearchBar } from '@/components/common/SearchBar';
import { SourceCheckboxList } from '@/components/filters/SourceCheckboxList';
import { DateRangePicker } from '@/components/filters/DateRangePicker';
import { LANGUAGES } from '@/lib/constants';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Filter, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { DateRange } from 'react-day-picker';
import { format } from 'date-fns';

export function FilterSidebar({ className }: { className?: string }) {
  const { language, from, to, setFilter, resetFilters } = useFiltersStore();
  const { isSidebarOpen, setSidebarOpen } = useUIStore();

  const handleDateChange = (range: DateRange | undefined) => {
    if (range?.from) setFilter('from', format(range.from, "yyyy-MM-dd'T'HH:mm:ssX"));
    else setFilter('from', '');
    
    if (range?.to) setFilter('to', format(range.to, "yyyy-MM-dd'T'HH:mm:ssX"));
    else setFilter('to', '');
  };

  const dateRange: DateRange | undefined = from ? {
    from: new Date(from),
    to: to ? new Date(to) : undefined
  } : undefined;

  return (
    <aside className={cn(
      "fixed inset-y-0 left-0 z-40 w-64 md:w-[260px] transform bg-card border-r shadow-lg md:shadow-none p-5 transition-transform duration-200 ease-in-out md:static md:translate-x-0 h-[100dvh] md:h-[calc(100vh-4rem)] overflow-y-auto flex flex-col gap-6",
      isSidebarOpen ? "translate-x-0" : "-translate-x-full",
      className
    )}>
      <div className="flex items-center justify-between md:hidden pb-4 border-b">
        <h2 className="text-lg font-semibold flex items-center gap-2 text-foreground"><Filter className="h-5 w-5" /> Filters</h2>
        <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(false)}>
          <X className="h-5 w-5" />
        </Button>
      </div>
      
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground hidden md:block">Filters</h3>
        <button onClick={resetFilters} className="text-xs text-primary hover:underline font-medium">Clear All</button>
      </div>
      
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-foreground">Keywords</h4>
        <SearchBar placeholder="e.g. artificial intelligence" />
      </div>

      <div className="space-y-3">
        <h4 className="text-sm font-medium text-foreground">Language</h4>
        <Select value={language} onValueChange={(v) => setFilter('language', v as string)}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select Language" />
          </SelectTrigger>
          <SelectContent>
            {LANGUAGES.map(lang => (
              <SelectItem key={lang.value} value={lang.value}>{lang.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        <h4 className="text-sm font-medium text-foreground">Date Range</h4>
        <DateRangePicker date={dateRange} setDate={handleDateChange} />
        <p className="text-[10px] text-muted-foreground">Free plan limited to past month.</p>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-medium text-foreground">Sources</h4>
          <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded">Max 20</span>
        </div>
        <SourceCheckboxList />
      </div>

      <div className="mt-auto pt-6 sticky bottom-0 bg-background/95 pb-2 md:static md:pb-0 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <Button 
          className="w-full font-bold shadow-md" 
          onClick={() => {
            setSidebarOpen(false); // Close mobile sidebar on apply
            // State is updated on every interaction, this button is mainly for UX
          }}
        >
          Apply Filters
        </Button>
      </div>
    </aside>
  );
}
