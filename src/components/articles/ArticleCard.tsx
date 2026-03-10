import Link from "next/link";
import Image from "next/image";
import { Article } from "@/src/types/article";
import { formatTimeAgo, slugify } from "@/src/lib/utils";
import { CategoryBadge } from "@/src/components/common/CategoryBadge";
import { BookmarkButton } from "@/src/components/common/BookmarkButton";
import { cn } from "@/src/lib/utils";
import { Avatar, AvatarFallback } from "@/src/components/ui/avatar";
import { useFiltersStore } from "@/src/store/filtersStore";
import { useArticleStore } from "@/src/store/articleStore";

interface ArticleCardProps {
  article: Article;
  size?: "large" | "default" | "compact";
  showSource?: boolean;
  className?: string;
}

export function ArticleCard({
  article,
  size = "default",
  showSource = true,
  className,
}: ArticleCardProps) {
  const { category } = useFiltersStore();
  const { setSelectedArticle } = useArticleStore();
  const badgeCategory = category || "General";
  const articleUrl = `/news/${slugify(article.title)}?url=${encodeURIComponent(article.url)}`;

  return (
    <div
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm transition-all hover:shadow-md",
        className,
      )}
    >
      {article.urlToImage && size !== "compact" && (
        <Link
          href={articleUrl}
          onClick={() => setSelectedArticle(article)}
          className="relative aspect-video w-full overflow-hidden bg-muted"
        >
          <Image
            src={article.urlToImage}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            loading="lazy"
          />
          <div className="absolute top-3 left-3">
            <CategoryBadge category={badgeCategory} />
          </div>
        </Link>
      )}

      <div
        className={cn("flex flex-1 flex-col p-5", size === "compact" && "p-4")}
      >
        <div className="flex items-center justify-between mb-2 gap-2 text-xs text-muted-foreground">
          {showSource && (
            <span className="font-medium text-foreground truncate">
              {article.source.name}
            </span>
          )}
          <span className="shrink-0">{formatTimeAgo(article.publishedAt)}</span>
        </div>

        <Link
          href={articleUrl}
          onClick={() => setSelectedArticle(article)}
          className="flex-1"
        >
          <h3
            className={cn(
              "font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary line-clamp-2",
              size === "large"
                ? "text-xl md:text-2xl mb-3 leading-tight"
                : "text-base md:text-lg mb-2 leading-tight",
            )}
          >
            {article.title}
          </h3>

          {size !== "compact" && article.description && (
            <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
              {article.description}
            </p>
          )}
        </Link>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
          <div className="flex items-center gap-2">
            {article.author ? (
              <>
                <Avatar className="h-6 w-6">
                  <AvatarFallback className="text-[10px]">
                    {article.author.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <span
                  className="text-xs font-medium text-muted-foreground truncate max-w-[120px]"
                  title={article.author}
                >
                  {article.author}
                </span>
              </>
            ) : (
              <span className="text-xs text-muted-foreground">NewsFlow</span>
            )}
          </div>
          <BookmarkButton article={article} />
        </div>
      </div>
    </div>
  );
}
