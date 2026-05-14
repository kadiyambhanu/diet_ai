"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { MealType } from "@/lib/types";

const hints: Record<MealType, string> = {
  breakfast: "7:00 – 9:30",
  lunch: "12:00 – 2:30",
  snack: "4:00 – 6:00",
  dinner: "7:30 – 9:30",
};

type MealTypeSelectorProps = {
  value: MealType;
  onChange: (v: MealType) => void;
};

export function MealTypeSelector({ value, onChange }: MealTypeSelectorProps) {
  return (
    <div className="space-y-2">
      <Tabs
        value={value}
        onValueChange={(v) => onChange(v as MealType)}
        className="w-full"
      >
        <TabsList className="grid w-full grid-cols-2 gap-1 bg-muted p-1 sm:grid-cols-4">
          <TabsTrigger value="breakfast">Breakfast</TabsTrigger>
          <TabsTrigger value="lunch">Lunch</TabsTrigger>
          <TabsTrigger value="snack">Snack</TabsTrigger>
          <TabsTrigger value="dinner">Dinner</TabsTrigger>
        </TabsList>
      </Tabs>
      <p className="text-center text-xs text-muted-foreground sm:text-left">
        Suggested window: {hints[value]}
      </p>
    </div>
  );
}
