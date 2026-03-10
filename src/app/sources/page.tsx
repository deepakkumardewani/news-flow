"use client";

import { Navbar } from "@/src/components/layout/Navbar";
import { Footer } from "@/src/components/layout/Footer";
import { useSources } from "@/src/hooks/useSources";
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/src/components/ui/card";
import { CategoryBadge } from "@/src/components/common/CategoryBadge";
import { ExternalLink } from "lucide-react";
import { SearchInput } from "@/src/components/common/SearchInput";
import { ErrorState } from "@/src/components/common/ErrorState";
import { EmptyState } from "@/src/components/common/EmptyState";
import { Skeleton } from "@/src/components/ui/skeleton";
import { buttonVariants } from "@/src/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import { LANGUAGES, COUNTRIES } from "@/src/lib/constants";
import Link from "next/link";

export default function SourcesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [language, setLanguage] = useState("");
  const [country, setCountry] = useState("");

  const { data, isLoading, isError, refetch } = useSources({
    language,
    country,
  });

  const sources = data?.sources || [];

  const filteredSources = sources.filter(
    (source) =>
      source.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      source.description?.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Explore Sources
          </h1>
          <p className="text-muted-foreground mt-2 max-w-2xl">
            Browse world-class publications and major news outlets providing
            comprehensive coverage across all categories.
          </p>
        </div>

        {/* Filters row */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex-1">
            <SearchInput
              placeholder="Search sources..."
              className="h-10 bg-background"
              defaultValue={searchQuery}
              onSubmit={(val) => setSearchQuery(val)}
              autoSubmit
            />
          </div>

          <Select value={language} onValueChange={(v) => setLanguage(v ?? "")}>
            <SelectTrigger className="w-full sm:w-[160px] h-10">
              <SelectValue placeholder="Language" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All Languages</SelectItem>
              {LANGUAGES.map((lang) => (
                <SelectItem key={lang.value} value={lang.value}>
                  {lang.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={country} onValueChange={(v) => setCountry(v ?? "")}>
            <SelectTrigger className="w-full sm:w-[160px] h-10">
              <SelectValue placeholder="Country" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All Countries</SelectItem>
              {COUNTRIES.map((c) => (
                <SelectItem key={c.value} value={c.value}>
                  {c.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {isError && <ErrorState onRetry={() => refetch()} />}

        {!isError && !isLoading && filteredSources.length === 0 && (
          <EmptyState
            title="No sources found"
            description="Try a different search term or filter"
            onAction={() => {
              setSearchQuery("");
              setLanguage("");
              setCountry("");
            }}
            actionLabel="Clear Filters"
          />
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {isLoading
            ? Array.from({ length: 12 }).map((_, i) => (
                <Card key={i} className="h-[220px]">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <Skeleton className="h-6 w-32" />
                      <Skeleton className="h-5 w-16 rounded-sm" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-2/3" />
                  </CardContent>
                </Card>
              ))
            : filteredSources.map((source) => (
                <Card
                  key={source.id}
                  className="flex flex-col hover:shadow-md transition-shadow"
                >
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start gap-4">
                      <CardTitle
                        className="text-lg line-clamp-1"
                        title={source.name}
                      >
                        {source.name}
                      </CardTitle>
                      <CategoryBadge category={source.category} />
                    </div>
                    <CardDescription className="uppercase text-xs tracking-wider flex items-center gap-2">
                      {source.language} • {source.country}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {source.description ||
                        "No description available for this source."}
                    </p>
                  </CardContent>
                  <CardFooter className="pt-0 flex justify-between">
                    <Link
                      href={`/news?sources=${source.id}`}
                      className={buttonVariants({
                        variant: "ghost",
                        size: "sm",
                        className:
                          "text-primary hover:text-primary hover:bg-primary/10 -ml-3",
                      })}
                    >
                      View Articles
                    </Link>
                    {source.url && (
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Visit Site"
                        className={buttonVariants({
                          variant: "ghost",
                          size: "icon",
                          className: "text-muted-foreground h-8 w-8",
                        })}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </CardFooter>
                </Card>
              ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
