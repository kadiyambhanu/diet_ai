"use client";

import { useMemo, useState } from "react";
import { FoodInputMethods } from "@/components/meal/FoodInputMethods";
import { FoodItemCard } from "@/components/meal/FoodItemCard";
import { MealTypeSelector } from "@/components/meal/MealTypeSelector";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/use-toast";
import { mockDetectedFoodsForAddMeal } from "@/lib/mock-data";
import type { FoodItem, MealType } from "@/lib/types";

type Method = "type" | "voice" | "photo";

export default function AddMealPage() {
  const [mealType, setMealType] = useState<MealType>("breakfast");
  const [method, setMethod] = useState<Method>("type");
  const [notes, setNotes] = useState("");
  const [items, setItems] = useState<FoodItem[]>(() =>
    mockDetectedFoodsForAddMeal.map((f) => ({
      id: f.id,
      name: f.name,
      quantity: f.quantity,
      calories: f.calories,
      macros: f.macros,
    })),
  );

  const totals = useMemo(() => {
    return items.reduce(
      (acc, it) => ({
        kcal: acc.kcal + it.calories,
        p: acc.p + it.macros.proteinG,
        c: acc.c + it.macros.carbsG,
        f: acc.f + it.macros.fatG,
      }),
      { kcal: 0, p: 0, c: 0, f: 0 },
    );
  }, [items]);

  async function logMeal() {
    const res = await fetch("/api/meals/log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mealType, items }),
    });
    const data = await res.json();
    if (data.ok) toast({ title: data.message });
    else toast({ title: "Error", description: data.error, variant: "destructive" });
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 pb-32">
      <MealTypeSelector value={mealType} onChange={setMealType} />
      <FoodInputMethods active={method} onChange={setMethod} />

      {method === "type" && (
        <div className="space-y-3">
          <Textarea
            rows={5}
            placeholder="e.g., 2 idly with sambar and coconut chutney..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="rounded-2xl text-base"
          />
          <Button
            type="button"
            onClick={() =>
              toast({
                title: "AI analysis",
                description: "Demo — detected foods shown below.",
              })
            }
          >
            Analyze with AI →
          </Button>
        </div>
      )}

      {method !== "type" && (
        <p className="rounded-2xl border border-dashed border-gray-200 bg-muted/40 p-6 text-sm text-muted-foreground dark:border-border">
          {method === "voice"
            ? "Voice capture would connect to speech-to-text in production."
            : "Photo upload would run vision + food estimation in production."}
        </p>
      )}

      <div className="space-y-3">
        <h2 className="text-lg font-semibold">Detected foods</h2>
        {items.map((it) => (
          <FoodItemCard
            key={it.id}
            item={it}
            onIncrement={() =>
              setItems((prev) =>
                prev.map((x) =>
                  x.id === it.id
                    ? {
                        ...x,
                        calories: Math.round(x.calories * 1.1),
                        macros: {
                          proteinG: Math.round(x.macros.proteinG * 1.1),
                          carbsG: Math.round(x.macros.carbsG * 1.1),
                          fatG: Math.round(x.macros.fatG * 1.1),
                        },
                      }
                    : x,
                ),
              )
            }
            onDecrement={() =>
              setItems((prev) =>
                prev.map((x) =>
                  x.id === it.id
                    ? {
                        ...x,
                        calories: Math.max(20, Math.round(x.calories * 0.9)),
                        macros: {
                          proteinG: Math.max(1, Math.round(x.macros.proteinG * 0.9)),
                          carbsG: Math.max(1, Math.round(x.macros.carbsG * 0.9)),
                          fatG: Math.max(1, Math.round(x.macros.fatG * 0.9)),
                        },
                      }
                    : x,
                ),
              )
            }
            onRemove={() => setItems((prev) => prev.filter((x) => x.id !== it.id))}
          />
        ))}
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-20 border-t border-gray-100 bg-background/95 p-4 backdrop-blur md:left-64 dark:border-border">
        <div className="mx-auto flex max-w-3xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium tabular-nums">
            Total: {totals.kcal} kcal | P: {totals.p}g | C: {totals.c}g | F: {totals.f}g
          </p>
          <Button className="sm:w-auto" type="button" onClick={logMeal}>
            Log Meal
          </Button>
        </div>
      </div>
    </div>
  );
}
