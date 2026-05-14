"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  BarChart3,
  Droplets,
  Flame,
  MessageCircle,
  PlusCircle,
  Scale,
} from "lucide-react";
import { AISuggestionCard } from "@/components/dashboard/AISuggestionCard";
import { CalorieRing } from "@/components/dashboard/CalorieRing";
import { MacroCards } from "@/components/dashboard/MacroCards";
import { MealTimeline } from "@/components/dashboard/MealTimeline";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { toast } from "@/components/ui/use-toast";
import {
  mockMealTimeline,
  mockTodayCaloriesConsumed,
  mockTodayMacros,
  mockUser,
} from "@/lib/mock-data";

export default function DashboardPage() {
  const [waterMl, setWaterMl] = useState(750);
  const waterTarget = 2000;

  const greeting = useMemo(() => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  }, []);

  const todayLabel = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  async function logWater() {
    const res = await fetch("/api/water/log", { method: "POST" });
    const data = await res.json();
    if (data.ok) {
      setWaterMl((w) => Math.min(w + 250, waterTarget + 500));
      toast({ title: data.message });
    }
  }

  const startKg = 77;
  const weightProgressPct = Math.min(
    100,
    Math.max(
      0,
      ((startKg - mockUser.currentWeightKg) / (startKg - mockUser.goalWeightKg)) * 100,
    ),
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card className="overflow-hidden border-0 bg-gradient-to-r from-primary/90 to-emerald-600 text-primary-foreground">
            <CardContent className="p-6">
              <p className="text-sm opacity-90">{todayLabel}</p>
              <h2 className="mt-1 text-2xl font-bold">
                {greeting}, {mockUser.name.split(" ")[0]} 👋
              </h2>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="flex flex-col items-center p-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
              <div className="flex flex-col items-center">
                <CalorieRing
                  consumed={mockTodayCaloriesConsumed}
                  target={mockUser.dailyCalorieTarget}
                />
                <MacroCards macros={mockTodayMacros} />
              </div>
              <div className="mt-6 w-full flex-1 sm:mt-0">
                <h3 className="text-lg font-semibold">Today&apos;s meals</h3>
                <div className="mt-4">
                  <MealTimeline slots={mockMealTimeline} />
                </div>
              </div>
            </CardContent>
          </Card>

          <AISuggestionCard
            mealName="Grilled Paneer + Brown Rice + Salad"
            reason="Your breakfast was high in carbs. This protein-rich lunch balances your intake."
          />
        </div>

        <aside className="space-y-4">
          <Card className="rounded-2xl">
            <CardContent className="space-y-4 p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Water</h3>
                <Droplets className="h-5 w-5 text-primary" />
              </div>
              <div className="flex items-center justify-center">
                <div className="relative h-28 w-28">
                  <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      className="stroke-muted"
                      strokeWidth="10"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      className="stroke-primary transition-all"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 40}`}
                      strokeDashoffset={`${2 * Math.PI * 40 * (1 - waterMl / waterTarget)}`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-lg font-bold">{waterMl}</span>
                    <span className="text-[10px] text-muted-foreground">/ {waterTarget} ml</span>
                  </div>
                </div>
              </div>
              <Button className="w-full" type="button" onClick={logWater}>
                Log Water (+250 ml)
              </Button>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="space-y-3 p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Weight</h3>
                <Scale className="h-5 w-5 text-primary" />
              </div>
              <p className="text-2xl font-bold tabular-nums">
                {mockUser.currentWeightKg} kg
                <span className="ml-2 text-sm font-normal text-muted-foreground">
                  → {mockUser.goalWeightKg} kg
                </span>
              </p>
              <Progress value={weightProgressPct} className="h-2" />
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="flex items-center gap-3 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-50 text-orange-600 dark:bg-orange-950/40">
                <Flame className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Today&apos;s streak</p>
                <p className="text-lg font-bold">5 day streak</p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="space-y-3 p-6">
              <h3 className="font-semibold">Quick actions</h3>
              <div className="grid grid-cols-3 gap-2">
                <Button variant="outline" size="icon" className="h-12 w-full" asChild>
                  <Link href="/add-meal" aria-label="Add meal">
                    <PlusCircle className="h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-12 w-full"
                  asChild
                >
                  <Link href="/ai-chat" aria-label="AI chat">
                    <MessageCircle className="h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="icon" className="h-12 w-full" asChild>
                  <Link href="/nutrition" aria-label="View analytics">
                    <BarChart3 className="h-5 w-5" />
                  </Link>
                </Button>
              </div>
              <p className="text-center text-xs text-muted-foreground">
                Add Meal · AI Chat · Analytics
              </p>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
