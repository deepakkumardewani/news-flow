import { FileQuestion } from "lucide-react";
import { Button, buttonVariants } from "@/src/components/ui/button";
import Link from "next/link";

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
}

export function EmptyState({
  title = "No results found",
  description = "We couldn't find anything matching your search. Try adjusting your filters.",
  actionLabel,
  actionHref,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex w-full flex-col items-center justify-center py-16 px-4 text-center border rounded-lg border-dashed bg-muted/20">
      <div className="bg-muted p-4 rounded-full mb-4">
        <FileQuestion className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold mb-2 text-foreground">{title}</h3>
      <p className="text-muted-foreground text-sm max-w-sm mb-6">
        {description}
      </p>

      {actionHref && actionLabel && (
        <Link href={actionHref} className={buttonVariants({})}>
          {actionLabel}
        </Link>
      )}
      {!actionHref && actionLabel && onAction && (
        <Button onClick={onAction}>{actionLabel}</Button>
      )}
    </div>
  );
}
