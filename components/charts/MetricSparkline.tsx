"use client";

import { Line, LineChart, ResponsiveContainer } from "recharts";

type MetricSparklineProps = {
  data: { day: string; value: number }[];
  color?: string;
};

export function MetricSparkline({ data, color = "hsl(var(--primary))" }: MetricSparklineProps) {
  return (
    <div className="h-12 w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
