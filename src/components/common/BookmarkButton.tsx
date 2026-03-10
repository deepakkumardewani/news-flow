"use client";

import { Bookmark } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { useBookmarksStore } from "@/src/store/bookmarksStore";
import { Article } from "@/src/types/article";
import { cn } from "@/src/lib/utils";
import { useEffect, useState } from "react";

interface BookmarkButtonProps {
  article: Article;
  className?: string;
  iconOnly?: boolean;
}

export function BookmarkButton({
  article,
  className,
  iconOnly = true,
}: BookmarkButtonProps) {
  const { isBookmarked, addBookmark, removeBookmark } = useBookmarksStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const bookmarked = mounted ? isBookmarked(article.url) : false;

  const toggleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (bookmarked) {
      removeBookmark(article.url);
    } else {
      addBookmark(article);
    }
  };

  return (
    <Button
      variant="ghost"
      size={iconOnly ? "icon" : "default"}
      className={cn(
        "text-muted-foreground hover:text-primary z-10",
        bookmarked && "text-primary",
        className,
      )}
      onClick={toggleBookmark}
      aria-label={bookmarked ? "Remove bookmark" : "Add bookmark"}
    >
      <Bookmark className={cn("h-5 w-5", bookmarked && "fill-current")} />
      {!iconOnly && (
        <span className="ml-2">{bookmarked ? "Saved" : "Save"}</span>
      )}
    </Button>
  );
}
