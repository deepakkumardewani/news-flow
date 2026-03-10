"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useArticleStore } from "@/src/store/articleStore";
import { Navbar } from "@/src/components/layout/Navbar";
import { Footer } from "@/src/components/layout/Footer";

import { ErrorState } from "@/src/components/common/ErrorState";
import { CategoryBadge } from "@/src/components/common/CategoryBadge";
import { Avatar, AvatarFallback } from "@/src/components/ui/avatar";
import { formatTimeAgo, formatDate, readingTime } from "@/src/lib/utils";
import { BookmarkButton } from "@/src/components/common/BookmarkButton";
import { ShareButtons } from "@/src/components/common/ShareButtons";
import { buttonVariants } from "@/src/components/ui/button";
import { ArrowLeft, Clock, CalendarDays, ExternalLink } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRelatedArticles } from "@/src/hooks/useRelatedArticles";
import { ArticleCard } from "@/src/components/articles/ArticleCard";
import { SkeletonCard } from "@/src/components/common/SkeletonCard";

function ArticleDetailContent() {
  const searchParams = useSearchParams();
  const url = searchParams.get("url");
  const { selectedArticle } = useArticleStore();

  // Use the article from the store if the URL matches (set when clicking a card)
  const article = selectedArticle?.url === url ? selectedArticle : null;

  const { data: relatedData, isLoading: relatedLoading } = useRelatedArticles(
    article?.source.id,
    undefined,
  );

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-8">
        <Link
          href="/news"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to News
        </Link>

        {!url ? (
          <ErrorState message="No article URL provided." />
        ) : !article ? (
          <div className="max-w-2xl mx-auto text-center py-20 space-y-4">
            <h2 className="text-2xl font-bold text-foreground">
              Article not available
            </h2>
            <p className="text-muted-foreground">
              This article could not be loaded. This usually happens when you
              navigate directly to a link rather than clicking from the news
              feed. Please go back and click the article from the list.
            </p>
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
            >
              <ArrowLeft className="h-4 w-4" /> Back to News
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
            <div className="lg:col-span-8 flex flex-col md:flex-row gap-6">
              <div className="hidden md:flex flex-col gap-4 sticky top-24 h-max pt-2">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider text-center">
                  Share
                </span>
                <ShareButtons
                  url={`/news/article?url=${encodeURIComponent(article.url)}`}
                  title={article.title}
                  vertical
                />
              </div>

              <article className="flex-1 max-w-3xl">
                <div className="mb-6">
                  <CategoryBadge
                    category={article.source.name}
                    className="mb-4 bg-primary/10 text-primary hover:bg-primary/20"
                  />

                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight md:leading-tight mb-6">
                    {article.title}
                  </h1>

                  <div className="flex flex-wrap items-center gap-y-4 gap-x-6 py-4 border-y text-sm text-muted-foreground">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback>
                          {article.author
                            ? article.author.substring(0, 2).toUpperCase()
                            : "NF"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="font-semibold text-foreground">
                          {article.author || "NewsFlow Staff"}
                        </span>
                        <span>{article.source.name}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 ml-auto sm:ml-0">
                      <div
                        className="flex items-center gap-1.5"
                        title={formatDate(article.publishedAt)}
                      >
                        <CalendarDays className="h-4 w-4" />
                        <span>{formatTimeAgo(article.publishedAt)}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="h-4 w-4" />
                        <span>
                          {readingTime(article.content || article.description)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="md:hidden flex items-center justify-between mb-8 py-2">
                  <span className="text-sm font-medium">
                    Share this article:
                  </span>
                  <ShareButtons
                    url={`/news/article?url=${encodeURIComponent(article.url)}`}
                    title={article.title}
                  />
                </div>

                {article.urlToImage && (
                  <figure className="mb-8 rounded-xl overflow-hidden border bg-muted relative w-full aspect-video max-h-[500px]">
                    <Image
                      src={article.urlToImage}
                      alt={article.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 800px"
                      priority
                    />
                  </figure>
                )}

                <div className="prose prose-lg dark:prose-invert max-w-none mb-10 text-foreground/90">
                  <p className="lead text-xl text-muted-foreground mb-6 font-medium">
                    {article.description}
                  </p>
                  <p>
                    {article.content
                      ? article.content.replace(/\[\+\d+ chars\]$/, "")
                      : "Content preview is currently unavailable for this article."}
                  </p>
                </div>

                <div className="bg-muted p-6 rounded-xl border flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
                  <div>
                    <h3 className="font-semibold text-lg mb-1">
                      Continue Reading
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Subscription may be required for premium content on{" "}
                      {article.source.name}.
                    </p>
                  </div>
                  <div className="flex items-center gap-3 w-full md:w-auto shrink-0">
                    <BookmarkButton
                      article={article}
                      iconOnly={false}
                      className="w-full md:w-auto border bg-background"
                    />
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({
                        size: "lg",
                        className: "w-full md:w-auto shadow-md",
                      })}
                    >
                      Read Full Article{" "}
                      <ExternalLink className="ml-2 h-4 w-4" />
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
                      {[1, 2, 3].map((i) => (
                        <SkeletonCard key={i} className="h-[300px]" />
                      ))}
                    </div>
                  ) : relatedData?.articles &&
                    relatedData.articles.length > 0 ? (
                    <div className="space-y-6">
                      {relatedData.articles
                        .filter((a) => a.url !== article.url)
                        .slice(0, 3)
                        .map((related, i) => (
                          <ArticleCard
                            key={i}
                            article={related}
                            size="compact"
                            showSource={false}
                          />
                        ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-sm italic">
                      No related articles found.
                    </p>
                  )}
                </div>
              </div>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default function ArticleDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center p-8 text-muted-foreground">
          Loading article...
        </div>
      }
    >
      <ArticleDetailContent />
    </Suspense>
  );
}
