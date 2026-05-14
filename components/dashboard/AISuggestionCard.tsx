import Link from "next/link";
import { Button } from "@/components/ui/button";

type AISuggestionCardProps = {
  title?: string;
  mealName: string;
  reason: string;
  href?: string;
};

export function AISuggestionCard({
  title = "Suggested Lunch",
  mealName,
  reason,
  href = "/ai-suggestions",
}: AISuggestionCardProps) {
  return (
    <div className="rounded-2xl border border-transparent bg-gradient-to-br from-green-50 via-emerald-50 to-green-100 p-6 text-foreground dark:from-primary/15 dark:via-emerald-950/30 dark:to-primary/10 dark:text-foreground">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-primary ring-1 ring-primary/20 dark:bg-background/60">
        <span aria-hidden>🤖</span> AI Recommendation
      </div>
      <p className="text-sm font-medium text-primary dark:text-primary">{title}</p>
      <h3 className="mt-1 text-xl font-bold tracking-tight">{mealName}</h3>
      <p className="mt-2 max-w-prose text-sm text-muted-foreground dark:text-muted-foreground">
        {reason}
      </p>
      <Button className="mt-4" asChild>
        <Link href={href}>View Full Plan →</Link>
      </Button>
    </div>
  );
}
