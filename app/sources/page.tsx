'use client';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useSources } from '@/hooks/useSources';
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { CategoryBadge } from '@/components/common/CategoryBadge';
import { Input } from '@/components/ui/input';
import { Search, ExternalLink } from 'lucide-react';
import { ErrorState } from '@/components/common/ErrorState';
import { EmptyState } from '@/components/common/EmptyState';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function SourcesPage() {
  const { data, isLoading, isError, refetch } = useSources();
  const [searchQuery, setSearchQuery] = useState('');

  const sources = data?.sources || [];
  
  const filteredSources = sources.filter(source => 
    source.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    source.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Explore Sources</h1>
            <p className="text-muted-foreground mt-2 max-w-2xl">
              Browse world-class publications and major news outlets providing comprehensive coverage across all categories.
            </p>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search sources..." 
              className="pl-9 h-11 bg-background"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {isError && <ErrorState onRetry={() => refetch()} />}
        
        {!isError && !isLoading && filteredSources.length === 0 && (
          <EmptyState title="No sources found" description="Try a different search term" onAction={() => setSearchQuery('')} actionLabel="Clear Search" />
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {isLoading ? (
            Array.from({ length: 12 }).map((_, i) => (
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
          ) : (
            filteredSources.map(source => (
              <Card key={source.id} className="flex flex-col hover:shadow-md transition-shadow">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start gap-4">
                    <CardTitle className="text-lg line-clamp-1" title={source.name}>{source.name}</CardTitle>
                    <CategoryBadge category={source.category} />
                  </div>
                  <CardDescription className="uppercase text-xs tracking-wider flex items-center gap-2">
                    {source.language} • {source.country}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {source.description || 'No description available for this source.'}
                  </p>
                </CardContent>
                <CardFooter className="pt-0 flex justify-between">
                  <Button variant="ghost" size="sm" asChild className="text-primary hover:text-primary hover:bg-primary/10 -ml-3">
                    <Link href={`/news?sources=${source.id}`}>View Articles</Link>
                  </Button>
                  {source.url && (
                    <Button variant="ghost" size="icon" asChild className="text-muted-foreground h-8 w-8">
                      <a href={source.url} target="_blank" rel="noopener noreferrer" title="Visit Site">
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
