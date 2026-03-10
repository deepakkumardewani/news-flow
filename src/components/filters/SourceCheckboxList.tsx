"use client";

import { useSources } from "@/src/hooks/useSources";
import { useFiltersStore } from "@/src/store/filtersStore";
import { Checkbox } from "@/src/components/ui/checkbox";
import { Label } from "@/src/components/ui/label";
import { useState } from "react";
import { Button } from "@/src/components/ui/button";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Skeleton } from "@/src/components/ui/skeleton";

export function SourceCheckboxList() {
  const { data, isLoading } = useSources();
  const { sources, setFilter } = useFiltersStore();
  const [expanded, setExpanded] = useState(false);

  const handleToggle = (sourceId: string, checked: boolean) => {
    if (checked) {
      if (sources.length < 20) {
        setFilter("sources", [...sources, sourceId]);
      }
    } else {
      setFilter(
        "sources",
        sources.filter((id) => id !== sourceId),
      );
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex items-center space-x-2">
            <Skeleton className="h-4 w-4 rounded" />
            <Skeleton className="h-4 w-24" />
          </div>
        ))}
      </div>
    );
  }

  const allSources = data?.sources || [];
  const displaySources = expanded ? allSources : allSources.slice(0, 5);

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {displaySources.map((source) => (
          <div key={source.id} className="flex items-center space-x-2">
            <Checkbox
              id={`source-${source.id}`}
              checked={sources.includes(source.id)}
              onCheckedChange={(checked) =>
                handleToggle(source.id, checked === true)
              }
              disabled={!sources.includes(source.id) && sources.length >= 20}
            />
            <Label
              htmlFor={`source-${source.id}`}
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 truncate max-w-[180px]"
              title={source.name}
            >
              {source.name}
            </Label>
          </div>
        ))}
      </div>

      {allSources.length > 5 && (
        <Button
          variant="ghost"
          size="sm"
          className="w-full text-xs text-muted-foreground justify-center hover:bg-transparent"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? (
            <>
              Show Less <ChevronUp className="ml-1 h-3 w-3" />
            </>
          ) : (
            <>
              Show All ({allSources.length}){" "}
              <ChevronDown className="ml-1 h-3 w-3" />
            </>
          )}
        </Button>
      )}
    </div>
  );
}
