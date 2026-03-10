'use client';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CategoryTabs } from '@/components/layout/CategoryTabs';
import { ArticleCard } from '@/components/articles/ArticleCard';
import { SkeletonCard } from '@/components/common/SkeletonCard';
import { useTopHeadlines } from '@/hooks/useTopHeadlines';
import { useFiltersStore } from '@/store/filtersStore';
import { ErrorState } from '@/components/common/ErrorState';
import { EmptyState } from '@/components/common/EmptyState';

export default function Home() {
  const { category, country } = useFiltersStore();
  const { data, isLoading, isError, refetch } = useTopHeadlines({ 
    category, 
    country,
    pageSize: 20
  });

  const articles = data?.articles || [];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <CategoryTabs />

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <SkeletonCard className="sm:col-span-2 lg:col-span-2 h-full min-h-[400px]" />
            {[...Array(6)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : articles.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {articles.map((article, index) => (
              <ArticleCard 
                key={`${article.url}-${index}`} 
                article={article} 
                size={index === 0 ? 'large' : 'default'} 
                className={index === 0 ? 'col-span-1 sm:col-span-2 lg:col-span-2 row-span-2' : ''}
              />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
