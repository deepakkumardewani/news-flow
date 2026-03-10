"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Article } from "@/src/types/article";
import { ArrowUpDown } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { formatDate, slugify } from "@/src/lib/utils";
import Link from "next/link";
import Image from "next/image";
import { CategoryBadge } from "../common/CategoryBadge";
import { BookmarkButton } from "../common/BookmarkButton";
import { useArticleStore } from "@/src/store/articleStore";

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/src/components/ui/hover-card";

function TitleCell({ article }: { article: Article }) {
  const articleUrl = `/news/${slugify(article.title)}?url=${encodeURIComponent(article.url)}`;
  const { setSelectedArticle } = useArticleStore();
  return (
    <div className="flex items-center gap-3">
      <BookmarkButton
        article={article}
        iconOnly={true}
        className="h-8 w-8 shrink-0"
      />

      <HoverCard>
        <HoverCardTrigger>
          <Link
            href={articleUrl}
            onClick={() => setSelectedArticle(article)}
            className="flex items-center gap-3 group"
          >
            <div className="h-10 w-16 shrink-0 overflow-hidden rounded bg-muted flex items-center justify-center border group-hover:border-primary/50 transition-colors relative">
              {article.urlToImage ? (
                <Image
                  src={article.urlToImage}
                  alt={article.title}
                  fill
                  className="object-cover"
                  sizes="64px"
                  loading="lazy"
                />
              ) : (
                <span className="text-[10px] text-muted-foreground uppercase">
                  Img
                </span>
              )}
            </div>
            <span className="font-medium group-hover:text-primary transition-colors line-clamp-2 max-w-[350px]">
              {article.title}
            </span>
          </Link>
        </HoverCardTrigger>
        <HoverCardContent className="w-80" side="right">
          <div className="space-y-2">
            <h4 className="font-semibold text-sm leading-tight">
              {article.title}
            </h4>
            <p className="text-xs text-muted-foreground line-clamp-4">
              {article.description ||
                "No description available for this article."}
            </p>
          </div>
        </HoverCardContent>
      </HoverCard>
    </div>
  );
}

export const columns: ColumnDef<Article>[] = [
  {
    accessorKey: "title",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="hover:bg-transparent px-0 font-semibold"
        >
          Title
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => <TitleCell article={row.original} />,
  },
  {
    accessorKey: "source.name",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="hover:bg-transparent px-0 font-semibold"
        >
          Source
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const sourceName = row.original.source?.name || "Unknown";
      return (
        <CategoryBadge
          category={sourceName}
          className="bg-primary/10 text-primary dark:bg-primary/20"
        />
      );
    },
  },
  {
    accessorKey: "author",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="hover:bg-transparent px-0 font-semibold"
        >
          Author
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      return (
        <div className="text-muted-foreground truncate max-w-[150px]">
          {row.original.author || "-"}
        </div>
      );
    },
  },
  {
    accessorKey: "publishedAt",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="hover:bg-transparent px-0 font-semibold"
        >
          Published Date
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      return (
        <div className="whitespace-nowrap text-muted-foreground text-sm">
          {formatDate(row.getValue("publishedAt"))}
        </div>
      );
    },
  },
];
