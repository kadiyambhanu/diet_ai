"use client";

import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { MacroBreakdownSlice } from "@/lib/types";

type MacroDonutChartProps = {
  data: MacroBreakdownSlice[];
};

export function MacroDonutChart({ data }: MacroDonutChartProps) {
  return (
    <div className="relative h-[280px] w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={70}
            outerRadius={100}
            paddingAngle={2}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} stroke="transparent" />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              borderRadius: 12,
              border: "1px solid hsl(var(--border))",
            }}
          />
          <Legend verticalAlign="bottom" height={36} />
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pb-10 text-center">
        <p className="text-xs font-medium text-muted-foreground">Today&apos;s Macros</p>
      </div>
    </div>
  );
}
