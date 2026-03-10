import { cn } from "@/src/lib/utils";

interface CategoryBadgeProps {
  category: string;
  className?: string;
}

const categoryColors: Record<string, string> = {
  business: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  entertainment:
    "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  general: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300",
  health: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  science: "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-300",
  sports:
    "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
  technology:
    "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300",
};

export function CategoryBadge({ category, className }: CategoryBadgeProps) {
  if (!category) return null;
  const normalized = category.toLowerCase();
  const colorClass =
    categoryColors[normalized] ||
    "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm px-2 py-0.5 text-xs font-medium uppercase tracking-wider",
        colorClass,
        className,
      )}
    >
      {category}
    </span>
  );
}
