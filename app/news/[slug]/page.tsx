'use client';

import { useSearchParams } from 'next/navigation';
import { useEverything } from '@/hooks/useEverything';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Skeleton } from '@/components/ui/skeleton';
import { ErrorState } from '@/components/common/ErrorState';
import { CategoryBadge } from '@/components/common/CategoryBadge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { formatTimeAgo, formatDate, readingTime } from '@/lib/utils';
import { BookmarkButton } from '@/components/common/BookmarkButton';
import { ShareButtons } from '@/components/common/ShareButtons';
import { Button, buttonVariants } from '@/components/ui/button';
import { ArrowLeft, Clock, CalendarDays, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { useRelatedArticles } from '@/hooks/useRelatedArticles';
import { ArticleCard } from '@/components/articles/ArticleCard';
import { SkeletonCard } from '@/components/common/SkeletonCard';
import { Suspense } from 'react';

function ArticleDetailContent() {
  const searchParams = useSearchParams();
  const url = searchParams.get('url');

  // To display the article, we can fetch from /everything filtered by exact URL
  // But due to NewsAPI limitations, q/sources are required. Searching by qInTitle of a generic term might fail.
  // The easiest way is to search by the exact domain and a snippet of the URL, or we can just run everything and filter.
  // Ideally, article data would be passed via Zustand or URL state.
  // A resilient way with NewsAPI is to find it via Everything API + domains filter.

  // Extract domain from URL
  const domain = url ? new URL(url).hostname.replace('www.', '') : undefined;

  const { data, isLoading, isError } = useEverything({
    q: 'news', // Dummy query
    domains: domain,
    pageSize: 100
  });

  const article = data?.articles?.find(a => a.url === url);

  // We should also gracefully handle when it can't be fetched (because of the 100 items limit).
  // Often with NewsAPI free tier, we cannot easily fetch a single article by URL.
  // A better architecture would use local state or passing full object. But we follow the PRD which asks for a /news/[slug] route.
  // Notice that "q: *" is invalid, so we just use the domain.

  // Related articles
  const { data: relatedData, isLoading: relatedLoading } = useRelatedArticles(
    article?.source.id,
    undefined
  );

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <Link href="/news" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to News
        </Link>
        
        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-6">
              <Skeleton className="h-8 w-32 rounded-full" />
              <Skeleton className="h-16 w-full" />
              <div className="flex items-center gap-4">
                <Skeleton className="h-12 w-12 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-24" />
                </div>
              </div>
              <Skeleton className="aspect-video w-full rounded-xl" />
              <Skeleton className="h-32 w-full" />
            </div>
            <div className="lg:col-span-4 space-y-6 hidden lg:block">
              <Skeleton className="h-8 w-48 mb-4" />
              <Skeleton className="h-64 w-full rounded-xl" />
              <Skeleton className="h-64 w-full rounded-xl" />
            </div>
          </div>
        ) : isError || (!isLoading && !article && url) ? (
          <ErrorState message="Could not find the requested article. It may be too old or unavailable on the free API tier." />
        ) : !url ? (
          <ErrorState message="No article URL provided." />
        ) : article ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
            <div className="lg:col-span-8 flex flex-col md:flex-row gap-6">
              
              <div className="hidden md:flex flex-col gap-4 sticky top-24 h-max pt-2">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider text-center">Share</span>
                <ShareButtons url={`/news/article?url=${encodeURIComponent(article.url)}`} title={article.title} vertical />
              </div>

              <article className="flex-1 max-w-3xl">
                <div className="mb-6">
                  <CategoryBadge category={article.source.name} className="mb-4 bg-primary/10 text-primary hover:bg-primary/20" />
                  
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight md:leading-tight mb-6">
                    {article.title}
                  </h1>
                  
                  <div className="flex flex-wrap items-center gap-y-4 gap-x-6 py-4 border-y text-sm text-muted-foreground">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback>{article.author ? article.author.substring(0,2).toUpperCase() : 'NF'}</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="font-semibold text-foreground">{article.author || 'NewsFlow Staff'}</span>
                        <span>{article.source.name}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 ml-auto sm:ml-0">
                      <div className="flex items-center gap-1.5" title={formatDate(article.publishedAt)}>
                        <CalendarDays className="h-4 w-4" />
                        <span>{formatTimeAgo(article.publishedAt)}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="h-4 w-4" />
                        <span>{readingTime(article.content || article.description)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="md:hidden flex items-center justify-between mb-8 py-2">
                  <span className="text-sm font-medium">Share this article:</span>
                  <ShareButtons url={`/news/article?url=${encodeURIComponent(article.url)}`} title={article.title} />
                </div>

                {article.urlToImage && (
                  <figure className="mb-8 rounded-xl overflow-hidden border bg-muted">
                    <img 
                      src={article.urlToImage} 
                      alt={article.title}
                      className="w-full object-cover max-h-[500px]"
                    />
                  </figure>
                )}

                <div className="prose prose-lg dark:prose-invert max-w-none mb-10 text-foreground/90">
                  <p className="lead text-xl text-muted-foreground mb-6 font-medium">
                    {article.description}
                  </p>
                  <p>
                    {article.content 
                      ? article.content.replace(/\[\+\d+ chars\]$/, '') 
                      : 'Content preview is currently unavailable for this article.'}
                  </p>
                </div>

                <div className="bg-muted p-6 rounded-xl border flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Continue Reading</h3>
                    <p className="text-sm text-muted-foreground">
                      Subscription may be required for premium content on {article.source.name}.
                    </p>
                  </div>
                  <div className="flex items-center gap-3 w-full md:w-auto shrink-0">
                    <BookmarkButton article={article} iconOnly={false} className="w-full md:w-auto border bg-background" />
                    <a href={article.url} target="_blank" rel="noopener noreferrer" className={buttonVariants({ size: "lg", className: "w-full md:w-auto shadow-md" })}>
                      Read Full Article <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            </div>
            
            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-10">
                <div>
                  <h3 className="font-bold text-xl mb-6 relative inline-block">
                    Related Articles
                    <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-primary rounded-full"></span>
                  </h3>
                  
                  {relatedLoading ? (
                    <div className="space-y-4">
                      {[1,2,3].map(i => <SkeletonCard key={i} className="h-[300px]" />)}
                    </div>
                  ) : relatedData?.articles && relatedData.articles.length > 0 ? (
                    <div className="space-y-6">
                      {relatedData.articles.filter(a => a.url !== article.url).slice(0, 3).map((related, i) => (
                        <ArticleCard key={i} article={related} size="compact" showSource={false} />
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-sm italic">No related articles found.</p>
                  )}
                </div>

                <div className="bg-card border rounded-xl p-6 shadow-sm">
                  <h3 className="font-bold text-lg mb-2">Stay Updated</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Get breaking news alerts and personalized summaries delivered to your inbox.
                  </p>
                  <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); }}>
                    <input type="email" placeholder="Your email address" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" required />
                    <Button type="submit" className="w-full font-semibold">Subscribe Now</Button>
                  </form>
                </div>
              </div>
            </aside>
          </div>
        ) : null}
      </main>

      <Footer />
    </div>
  );
}

export default function ArticleDetailPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center p-8 text-muted-foreground">Loading article...</div>}>
      <ArticleDetailContent />
    </Suspense>
  );
}
