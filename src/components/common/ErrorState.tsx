import { AlertCircle } from "lucide-react";
import { Button } from "@/src/components/ui/button";

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({
  message = "Something went wrong loading the news.",
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex w-full flex-col items-center justify-center py-12 px-4 text-center border border-destructive/20 rounded-lg bg-destructive/5 text-destructive">
      <AlertCircle className="h-10 w-10 mb-4 opacity-80" />
      <h3 className="text-lg font-semibold mb-2 text-foreground">
        Error Loading Content
      </h3>
      <p className="text-sm max-w-md mb-6 opacity-90 text-foreground">
        {message}
      </p>

      {onRetry && (
        <Button variant="outline" onClick={onRetry}>
          Try Again
        </Button>
      )}
    </div>
  );
}
