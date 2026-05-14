"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  mockMacroBreakdown,
  mockMetricTrends,
  mockNutritionInsights,
  mockWeeklyCalories,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const WeeklyCalorieChart = dynamic(
  () =>
    import("@/components/charts/WeeklyCalorieChart").then((m) => m.WeeklyCalorieChart),
  { ssr: false, loading: () => <Skeleton className="h-[320px] w-full rounded-xl" /> },
);

const MacroDonutChart = dynamic(
  () =>
    import("@/components/charts/MacroDonutChart").then((m) => m.MacroDonutChart),
  { ssr: false, loading: () => <Skeleton className="h-[280px] w-full rounded-xl" /> },
);

const MetricSparkline = dynamic(
  () =>
    import("@/components/charts/MetricSparkline").then((m) => m.MetricSparkline),
  { ssr: false, loading: () => <Skeleton className="h-12 w-full rounded-md" /> },
);

function ChartSection({ range }: { range: "today" | "week" | "month" }) {
  const data = useMemo(() => {
    if (range === "today") {
      const last = mockWeeklyCalories[mockWeeklyCalories.length - 1];
      return [{ ...last, date: "Today" }];
    }
    if (range === "month") {
      return mockWeeklyCalories.map((d, i) => ({
        ...d,
        consumed: d.consumed + (i % 3) * 50 - 30,
      }));
    }
    return mockWeeklyCalories;
  }, [range]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-gray-100 bg-card p-4 dark:border-border">
        <h2 className="mb-2 text-sm font-semibold">Calories</h2>
        <WeeklyCalorieChart data={data} />
      </div>
      <div className="rounded-2xl border border-gray-100 bg-card p-4 dark:border-border">
        <h2 className="mb-2 text-sm font-semibold">Macro breakdown</h2>
        <MacroDonutChart data={mockMacroBreakdown} />
      </div>
    </div>
  );
}

function statusBadge(status: "on_track" | "low" | "high") {
  const map = {
    on_track: { label: "On Track", className: "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200" },
    low: { label: "Low", className: "bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-200" },
    high: { label: "High", className: "bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200" },
  };
  const s = map[status];
  return (
    <span className={cn("rounded-full px-2 py-0.5 text-xs font-semibold", s.className)}>
      {s.label}
    </span>
  );
}

export default function NutritionPage() {
  const [range, setRange] = useState<"today" | "week" | "month">("week");

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <Tabs
        value={range}
        onValueChange={(v) => setRange(v as typeof range)}
        className="w-full"
      >
        <TabsList>
          <TabsTrigger value="today">Today</TabsTrigger>
          <TabsTrigger value="week">Week</TabsTrigger>
          <TabsTrigger value="month">Month</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="mt-6">
        <ChartSection range={range} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {mockMetricTrends.map((m) => (
          <div
            key={m.id}
            className="rounded-2xl border border-gray-100 bg-card p-4 dark:border-border"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-2xl">{m.icon}</p>
                <p className="mt-1 text-sm font-medium text-muted-foreground">{m.label}</p>
                <p className="text-lg font-bold">{m.todayValue}</p>
              </div>
              {statusBadge(m.status)}
            </div>
            <MetricSparkline data={m.sparkline} />
          </div>
        ))}
      </div>

      <div>
        <h2 className="mb-3 text-lg font-semibold">Insights</h2>
        <div className="grid gap-3 md:grid-cols-3">
          {mockNutritionInsights.map((ins) => (
            <div
              key={ins.id}
              className="rounded-2xl border border-gray-100 bg-card p-4 text-sm leading-relaxed dark:border-border"
            >
              <span className="text-xl">{ins.icon}</span>
              <p className="mt-2">{ins.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
