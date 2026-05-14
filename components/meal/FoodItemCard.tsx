"use client";

import { Minus, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { FoodItem } from "@/lib/types";

type FoodItemCardProps = {
  item: FoodItem;
  onIncrement: () => void;
  onDecrement: () => void;
  onRemove: () => void;
};

export function FoodItemCard({
  item,
  onIncrement,
  onDecrement,
  onRemove,
}: FoodItemCardProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-gray-100 bg-card p-4 sm:flex-row sm:items-center dark:border-border">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-semibold">{item.name}</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium">
            {item.quantity}
          </span>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{item.calories} kcal</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <span className="rounded-md bg-violet-50 px-2 py-0.5 text-xs font-medium text-violet-800 dark:bg-violet-950/40 dark:text-violet-200">
            P {item.macros.proteinG}g
          </span>
          <span className="rounded-md bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
            C {item.macros.carbsG}g
          </span>
          <span className="rounded-md bg-rose-50 px-2 py-0.5 text-xs font-medium text-rose-800 dark:bg-rose-950/40 dark:text-rose-200">
            F {item.macros.fatG}g
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2 self-end sm:self-center">
        <div className="flex items-center rounded-lg border border-gray-100 dark:border-border">
          <Button type="button" variant="ghost" size="icon" onClick={onDecrement}>
            <Minus className="h-4 w-4" />
          </Button>
          <Button type="button" variant="ghost" size="icon" onClick={onIncrement}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <Button type="button" variant="outline" size="icon" onClick={onRemove}>
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
