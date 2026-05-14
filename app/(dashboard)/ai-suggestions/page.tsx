"use client";

import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { toast } from "@/components/ui/use-toast";
import { mockAiMealRecommendations } from "@/lib/mock-data";

export default function AiSuggestionsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 pb-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">AI Meal Plan</h1>
        <p className="text-muted-foreground">Based on your breakfast today</p>
      </div>

      <div className="flex flex-wrap gap-2">
        <span className="rounded-full border border-gray-100 bg-muted px-3 py-1 text-xs font-medium dark:border-border">
          Breakfast: 520 kcal
        </span>
        <span className="rounded-full border border-amber-100 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-900 dark:border-amber-900/40 dark:bg-amber-950/30 dark:text-amber-100">
          High Carbs
        </span>
        <span className="rounded-full border border-violet-100 bg-violet-50 px-3 py-1 text-xs font-medium text-violet-900 dark:border-violet-900/40 dark:bg-violet-950/30 dark:text-violet-100">
          Low Protein
        </span>
      </div>

      <div className="space-y-4">
        {mockAiMealRecommendations.map((rec) => (
          <div
            key={rec.id}
            className="rounded-2xl border border-gray-100 bg-card p-6 dark:border-border"
          >
            <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              {rec.mealLabel}
            </span>
            <h2 className="mt-3 text-xl font-bold">{rec.mealName}</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {rec.cuisineTags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-gray-100 px-2 py-0.5 text-xs text-muted-foreground dark:border-border"
                >
                  {t}
                </span>
              ))}
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              {rec.calories} kcal · P {rec.macros.proteinG}g · C {rec.macros.carbsG}g · F{" "}
              {rec.macros.fatG}g
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {rec.ingredients.map((ing) => (
                <span
                  key={ing}
                  className="rounded-md bg-muted px-2 py-1 text-xs font-medium"
                >
                  {ing}
                </span>
              ))}
            </div>

            <Accordion type="single" collapsible className="mt-4">
              <AccordionItem value="why">
                <AccordionTrigger>Why this meal?</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  {rec.reasoning}
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <Button
              className="mt-4 w-full sm:w-auto"
              type="button"
              variant="secondary"
              onClick={() =>
                toast({ title: "Added", description: `${rec.mealName} saved to today.` })
              }
            >
              Add to Today&apos;s Plan
            </Button>
          </div>
        ))}
      </div>

      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={() =>
          toast({
            title: "Regenerated",
            description: "New suggestions would load from the model in production.",
          })
        }
      >
        🔄 Regenerate Suggestions
      </Button>
    </div>
  );
}
