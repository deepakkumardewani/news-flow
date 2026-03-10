"use client";

import { Download } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Article } from "@/src/types/article";
import { formatDate } from "@/src/lib/utils";
import { toast } from "sonner";

interface ExportCSVProps {
  data: Article[];
  filename?: string;
}

export function ExportCSV({
  data,
  filename = "news-export.csv",
}: ExportCSVProps) {
  const exportToCSV = () => {
    if (!data || data.length === 0) {
      toast.error("No data to export");
      return;
    }

    const headers = ["Title", "Source", "Author", "Published At", "URL"];
    const rows = data.map((article) => [
      `"${article.title.replace(/"/g, '""')}"`,
      `"${article.source.name}"`,
      `"${article.author || ""}"`,
      `"${formatDate(article.publishedAt)}"`,
      `"${article.url}"`,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((r) => r.join(",")),
    ].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);

    link.setAttribute("href", url);
    link.setAttribute("download", filename);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success("Export started");
  };

  return (
    <Button variant="outline" size="sm" onClick={exportToCSV} className="gap-2">
      <Download className="h-4 w-4" />
      Export CSV
    </Button>
  );
}
