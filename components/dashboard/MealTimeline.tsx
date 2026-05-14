"use client";

import Link from "next/link";
import { Check, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { MealTimelineSlot } from "@/lib/types";
import { cn } from "@/lib/utils";

type MealTimelineProps = {
  slots: MealTimelineSlot[];
};

export function MealTimeline({ slots }: MealTimelineProps) {
  return (
    <div className="space-y-0 divide-y divide-gray-100 rounded-2xl border border-gray-100 bg-card dark:divide-border dark:border-border">
      {slots.map((slot) => (
        <div
          key={slot.mealType}
          className="flex items-start gap-3 p-4 sm:items-center sm:gap-4"
        >
          <div
            className={cn(
              "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border",
              slot.logged
                ? "border-primary/30 bg-primary/10 text-primary"
                : "border-gray-200 bg-muted text-muted-foreground dark:border-border",
            )}
          >
            {slot.logged ? (
              <Check className="h-4 w-4" strokeWidth={3} />
            ) : (
              <Circle className="h-4 w-4" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-2">
              <p className="font-semibold">{slot.label}</p>
              <span className="text-xs text-muted-foreground">{slot.timeHint}</span>
            </div>
            {slot.logged && slot.foodSummary ? (
              <p className="mt-1 text-sm text-muted-foreground">
                {slot.foodSummary}
                {slot.calories != null && (
                  <span className="ml-2 font-medium text-foreground">
                    · {slot.calories} kcal
                  </span>
                )}
              </p>
            ) : (
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="text-sm text-muted-foreground">Not logged yet</span>
                {slot.mealType === "lunch" && (
                  <Button size="sm" className="rounded-full" asChild>
                    <Link href="/add-meal">Add Lunch</Link>
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
