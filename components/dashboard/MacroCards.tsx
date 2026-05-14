import type { Macros } from "@/lib/types";

type MacroCardsProps = {
  macros: Macros;
};

export function MacroCards({ macros }: MacroCardsProps) {
  const items = [
    { label: "Protein", value: `${macros.proteinG}g`, className: "bg-violet-50 text-violet-800 dark:bg-violet-950/40 dark:text-violet-200" },
    { label: "Carbs", value: `${macros.carbsG}g`, className: "bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-200" },
    { label: "Fat", value: `${macros.fatG}g`, className: "bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200" },
  ];
  return (
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {items.map((m) => (
        <span
          key={m.label}
          className={`rounded-full border border-gray-100 px-3 py-1 text-xs font-semibold dark:border-border ${m.className}`}
        >
          {m.label} {m.value}
        </span>
      ))}
    </div>
  );
}
