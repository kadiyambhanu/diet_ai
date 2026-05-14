"use client";

type CalorieRingProps = {
  consumed: number;
  target: number;
  size?: number;
  stroke?: number;
};

export function CalorieRing({
  consumed,
  target,
  size = 200,
  stroke = 14,
}: CalorieRingProps) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.min(consumed / target, 1);
  const offset = c * (1 - pct);

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          className="stroke-muted"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          className="stroke-primary transition-all duration-500"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <p className="text-2xl font-bold tabular-nums text-foreground">
          {consumed}
          <span className="text-base font-medium text-muted-foreground">
            {" "}
            / {target}
          </span>
        </p>
        <p className="text-xs font-medium text-muted-foreground">kcal</p>
      </div>
    </div>
  );
}
