"use client";

import {
  Bar,
  CartesianGrid,
  Legend,
  Line,
  ComposedChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { DayCalorieSummary } from "@/lib/types";

type WeeklyCalorieChartProps = {
  data: DayCalorieSummary[];
};

export function WeeklyCalorieChart({ data }: WeeklyCalorieChartProps) {
  return (
    <div className="h-[320px] w-full min-h-[200px] min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
          <XAxis dataKey="date" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} width={40} />
          <Tooltip
            contentStyle={{
              borderRadius: 12,
              border: "1px solid hsl(var(--border))",
            }}
          />
          <Legend />
          <Bar dataKey="consumed" name="Consumed" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
          <Line
            type="monotone"
            dataKey="target"
            name="Target"
            stroke="hsl(var(--muted-foreground))"
            strokeWidth={2}
            strokeDasharray="4 4"
            dot={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
