'use client';

import { ColumnDef } from "@tanstack/react-table"
import { Article } from "@/types/article"
import { ArrowUpDown, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { formatDate, slugify } from "@/lib/utils"
import Link from "next/link"
import { CategoryBadge } from "../common/CategoryBadge"
import { BookmarkButton } from "../common/BookmarkButton"

export const columns: ColumnDef<Article>[] = [
  {
    accessorKey: "thumbnail",
    header: "Image",
    cell: ({ row }) => {
      const article = row.original;
      return (
        <div className="h-10 w-10 shrink-0 overflow-hidden rounded bg-muted flex items-center justify-center">
          {article.urlToImage ? (
            <img 
              src={article.urlToImage} 
              alt={article.title} 
              className="h-full w-full object-cover"
              loading="lazy"
            />
          ) : (
            <span className="text-[10px] text-muted-foreground uppercase">Img</span>
          )}
        </div>
      );
    },
  },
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
      )
    },
    cell: ({ row }) => {
      const article = row.original;
      const articleUrl = `/news/${slugify(article.title)}?url=${encodeURIComponent(article.url)}`;
      return (
        <Link href={articleUrl} className="font-medium hover:text-primary transition-colors line-clamp-2 max-w-[400px]">
          {article.title}
        </Link>
      );
    },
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
      )
    },
    cell: ({ row }) => {
      const sourceName = row.original.source?.name || 'Unknown';
      return <CategoryBadge category={sourceName} className="bg-primary/10 text-primary dark:bg-primary/20" />;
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
      )
    },
    cell: ({ row }) => {
      return <div className="text-muted-foreground truncate max-w-[150px]">{row.original.author || '-'}</div>;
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
          Date
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    cell: ({ row }) => {
      return <div className="whitespace-nowrap text-muted-foreground text-sm">{formatDate(row.getValue("publishedAt"))}</div>;
    },
  },
  {
    id: "actions",
    header: () => <div className="text-right">Actions</div>,
    cell: ({ row }) => {
      const article = row.original;
      const articleUrl = `/news/${slugify(article.title)}?url=${encodeURIComponent(article.url)}`;
      return (
        <div className="flex items-center justify-end gap-1">
          <BookmarkButton article={article} iconOnly={true} className="h-8 w-8" />
          <Button variant="ghost" size="icon" asChild className="h-8 w-8 text-muted-foreground hover:text-foreground">
            <Link href={articleUrl}>
              <ExternalLink className="h-4 w-4" />
              <span className="sr-only">Read</span>
            </Link>
          </Button>
        </div>
      );
    },
  },
]
