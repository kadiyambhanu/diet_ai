"use client";

import { cn } from "@/lib/utils";

type Method = "type" | "voice" | "photo";

type FoodInputMethodsProps = {
  active: Method;
  onChange: (m: Method) => void;
};

const methods: { id: Method; emoji: string; title: string; desc: string }[] = [
  { id: "type", emoji: "📝", title: "Type Food", desc: "Describe what you ate" },
  { id: "voice", emoji: "🎤", title: "Voice Input", desc: "Speak your meal" },
  { id: "photo", emoji: "📷", title: "Upload Photo", desc: "Take or upload a photo" },
];

export function FoodInputMethods({ active, onChange }: FoodInputMethodsProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {methods.map((m) => (
        <button
          key={m.id}
          type="button"
          onClick={() => onChange(m.id)}
          className={cn(
            "flex flex-col items-start rounded-2xl border border-gray-100 bg-card p-4 text-left transition-colors hover:border-primary/40 dark:border-border",
            active === m.id && "border-primary ring-2 ring-primary/20",
          )}
        >
          <span className="text-2xl" aria-hidden>
            {m.emoji}
          </span>
          <p className="mt-2 font-semibold">{m.title}</p>
          <p className="mt-1 text-sm text-muted-foreground">{m.desc}</p>
        </button>
      ))}
    </div>
  );
}
