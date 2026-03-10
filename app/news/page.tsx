'use client';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FilterSidebar } from '@/components/filters/FilterSidebar';
import { CategorySidebarNav } from '@/components/filters/CategorySidebarNav';
import { ArticleCard } from '@/components/articles/ArticleCard';
import { ArticleTable } from '@/components/articles/ArticleTable';
import { useEverything } from '@/hooks/useEverything';
import { useFiltersStore } from '@/store/filtersStore';
import { useUIStore } from '@/store/uiStore';
import { Button } from '@/components/ui/button';
import { LayoutGrid, List, SlidersHorizontal } from 'lucide-react';
import { ExportCSV } from '@/components/common/ExportCSV';
import { SortSelect } from '@/components/filters/SortSelect';
import { ErrorState } from '@/components/common/ErrorState';
import { EmptyState } from '@/components/common/EmptyState';
import { SkeletonCard } from '@/components/common/SkeletonCard';
import { useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

function NewsContent() {
  const { query, language, from, to, sortBy, sources, setFilter } = useFiltersStore();
  const { viewMode, setViewMode, setSidebarOpen } = useUIStore();
  const searchParams = useSearchParams();

  useEffect(() => {
    const q = searchParams.get('q');
    if (q) {
      setFilter('query', q);
    }
  }, [searchParams, setFilter]);

  const { data, isLoading, isError, refetch } = useEverything({
    q: query || 'news', // NewsAPI requires at least 'q' or 'sources' or 'domains' for /everything
    language,
    from,
    to,
    sortBy,
    sources: sources.length > 0 ? sources.join(',') : undefined,
  });

  const articles = data?.articles || [];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
        {viewMode === 'grid' ? <FilterSidebar /> : (
          <aside className="hidden md:block w-[260px] border-r bg-card p-5 shrink-0 overflow-y-auto">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">Categories</h3>
            <CategorySidebarNav />
          </aside>
        )}
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8 w-full">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground">Search Results</h1>
                {!isLoading && data?.totalResults !== undefined && (
                  <p className="text-muted-foreground text-sm mt-1">
                    Showing top results {query ? <span className="font-medium">for &quot;{query}&quot;</span> : ''}
                  </p>
                )}
              </div>
              
              <div className="flex flex-wrap items-center gap-2 sm:gap-4 self-stretch sm:self-auto">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className={viewMode === 'grid' ? "md:hidden" : "hidden"}
                  onClick={() => setSidebarOpen(true)}
                >
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  Filters
                </Button>
              
                <SortSelect />
                
                <div className="flex items-center border rounded-md">
                  <Button 
                    variant={viewMode === 'grid' ? 'secondary' : 'ghost'} 
                    size="icon" 
                    className="h-9 w-9 rounded-none rounded-l-md"
                    onClick={() => setViewMode('grid')}
                    title="Grid View"
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant={viewMode === 'table' ? 'secondary' : 'ghost'} 
                    size="icon"
                    className="h-9 w-9 rounded-none rounded-r-md"
                    onClick={() => setViewMode('table')}
                    title="Table View"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
                
                {viewMode === 'table' && <ExportCSV data={articles} />}
              </div>
            </div>

            {isError ? (
              <ErrorState onRetry={() => refetch()} />
            ) : viewMode === 'table' ? (
              <ArticleTable data={articles} isLoading={isLoading} />
            ) : isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(9)].map((_, i) => <SkeletonCard key={i} />)}
              </div>
            ) : articles.length === 0 ? (
              <EmptyState />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 flex-1">
                {articles.map((article, i) => (
                  <ArticleCard key={`${article.url}-${i}`} article={article} />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
      
      <Footer />
    </div>
  );
}

export default function NewsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center p-8 text-muted-foreground">Loading NewsFlow...</div>}>
      <NewsContent />
    </Suspense>
  );
}
