"use client";

import {
  Area,
  CartesianGrid,
  Line,
  ComposedChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { WeightEntry } from "@/lib/types";

type WeightLineChartProps = {
  data: WeightEntry[];
  goalKg: number;
};

export function WeightLineChart({ data, goalKg }: WeightLineChartProps) {
  const chartData = data.map((d) => ({
    ...d,
    display: d.date.slice(5),
    goal: goalKg,
  }));

  return (
    <div className="h-[320px] w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="weightFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.35} />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
          <XAxis dataKey="display" tick={{ fontSize: 10 }} interval={4} />
          <YAxis domain={["dataMin - 1", "dataMax + 1"]} tick={{ fontSize: 12 }} width={44} />
          <Tooltip
            labelFormatter={(_, p) => {
              const pl = p?.[0]?.payload as { date?: string } | undefined;
              return pl?.date ?? "";
            }}
            formatter={(value) => {
              const n = typeof value === "number" ? value : Number(value);
              return [`${Number.isFinite(n) ? n : "—"} kg`, "Weight"];
            }}
            contentStyle={{
              borderRadius: 12,
              border: "1px solid hsl(var(--border))",
            }}
          />
          <Area
            type="monotone"
            dataKey="weightKg"
            stroke="none"
            fill="url(#weightFill)"
            fillOpacity={1}
          />
          <Line
            type="monotone"
            dataKey="weightKg"
            stroke="hsl(var(--primary))"
            strokeWidth={2}
            dot={false}
            name="Weight"
          />
          <Line
            type="monotone"
            dataKey="goal"
            stroke="hsl(var(--muted-foreground))"
            strokeWidth={2}
            strokeDasharray="6 6"
            dot={false}
            name="Goal"
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
