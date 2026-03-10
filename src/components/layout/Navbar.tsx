"use client";

import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { useThemeStore } from "@/src/store/themeStore";
import { useBookmarksStore } from "@/src/store/bookmarksStore";
import { useEffect, useState, Suspense } from "react";
import { SearchInput } from "@/src/components/common/SearchInput";
import { useSearchParams } from "next/navigation";

/** Inner component that safely reads search params — must be inside Suspense. */
function NavbarSearch() {
  const searchParams = useSearchParams();
  return (
    <SearchInput
      placeholder="Search news..."
      wrapperClassName="h-9"
      className="h-9"
      defaultValue={searchParams.get("q") || ""}
    />
  );
}

export function Navbar() {
  const { theme, setTheme } = useThemeStore();
  const bookmarks = useBookmarksStore((state) => state.bookmarks);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (
      theme === "dark" ||
      (theme === "system" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6 md:gap-10">
          <Link
            href="/"
            className="font-bold text-xl text-primary flex items-center gap-2"
          >
            <span className="bg-primary text-primary-foreground p-1 rounded-md text-sm leading-none">
              NF
            </span>
            NewsFlow
          </Link>
          <nav className="hidden md:flex gap-6">
            <Link
              href="/"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Home
            </Link>
            <Link
              href="/news"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              News
            </Link>
            <Link
              href="/sources"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Sources
            </Link>
            <Link
              href="/bookmarks"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
            >
              Bookmarks{" "}
              {mounted && bookmarks.length > 0 && (
                <span className="bg-primary text-primary-foreground text-[10px] px-1.5 py-0.5 rounded-full">
                  {bookmarks.length}
                </span>
              )}
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <div className="hidden md:block w-64 lg:w-80">
            {/* Suspense required — NavbarSearch calls useSearchParams() */}
            <Suspense
              fallback={
                <div className="h-9 w-full rounded-md bg-muted animate-pulse" />
              }
            >
              <NavbarSearch />
            </Suspense>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
