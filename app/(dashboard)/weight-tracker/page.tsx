"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/components/ui/use-toast";
import { mockUser, mockWeightLog } from "@/lib/mock-data";

const WeightLineChart = dynamic(
  () =>
    import("@/components/charts/WeightLineChart").then((m) => m.WeightLineChart),
  { ssr: false, loading: () => <Skeleton className="h-[320px] w-full rounded-xl" /> },
);

const startKg = 77;

export default function WeightTrackerPage() {
  const [weightInput, setWeightInput] = useState("74.5");

  const lost = startKg - mockUser.currentWeightKg;
  const remaining = mockUser.currentWeightKg - mockUser.goalWeightKg;
  const estDays = Math.round(remaining / 0.15);

  const progressPct = Math.min(
    100,
    Math.max(0, ((startKg - mockUser.currentWeightKg) / (startKg - mockUser.goalWeightKg)) * 100),
  );

  async function logWeight() {
    const res = await fetch("/api/weight/log", { method: "POST" });
    const data = await res.json();
    if (data.ok) toast({ title: data.message });
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Current Weight", value: `${mockUser.currentWeightKg} kg` },
          { label: "Goal Weight", value: `${mockUser.goalWeightKg} kg` },
          { label: "Lost So Far", value: `${lost.toFixed(1)} kg` },
          { label: "Days to Goal", value: `~${estDays} days` },
        ].map((s) => (
          <Card key={s.label} className="rounded-2xl">
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className="mt-2 text-2xl font-bold tabular-nums">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="rounded-2xl">
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold">Weight trend</h2>
          <WeightLineChart data={mockWeightLog} goalKg={mockUser.goalWeightKg} />
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="rounded-2xl">
          <CardContent className="space-y-4 p-6">
            <h2 className="text-lg font-semibold">Log weight</h2>
            <div className="space-y-2">
              <Label htmlFor="w">Today&apos;s weight (kg)</Label>
              <Input
                id="w"
                type="number"
                step="0.1"
                value={weightInput}
                onChange={(e) => setWeightInput(e.target.value)}
              />
            </div>
            <Button type="button" onClick={logWeight}>
              Log Weight
            </Button>
            <p className="text-sm text-muted-foreground">Last logged: Yesterday — 74.5 kg</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardContent className="space-y-4 p-6">
            <h2 className="text-lg font-semibold">Weekly insight</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              You&apos;ve lost 0.3 kg this week. Stay consistent with your protein intake!
            </p>
            <div>
              <div className="mb-2 flex justify-between text-xs text-muted-foreground">
                <span>Toward goal</span>
                <span>{Math.round(progressPct)}%</span>
              </div>
              <Progress value={progressPct} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
