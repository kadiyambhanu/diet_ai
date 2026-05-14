"use client";

import { Mic, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ChatInputProps = {
  value: string;
  onChange: (v: string) => void;
  onSend: () => void;
  onMic?: () => void;
  placeholder?: string;
};

export function ChatInput({
  value,
  onChange,
  onSend,
  onMic,
  placeholder = "Ask anything about nutrition...",
}: ChatInputProps) {
  return (
    <div className="flex items-center gap-2 rounded-2xl border border-gray-100 bg-card p-2 dark:border-border">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="shrink-0"
        onClick={onMic}
        aria-label="Voice input"
      >
        <Mic className="h-5 w-5" />
      </Button>
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="border-0 bg-transparent shadow-none focus-visible:ring-0"
        onKeyDown={(e) => {
          if (e.key === "Enter") onSend();
        }}
      />
      <Button type="button" size="icon" className="shrink-0" onClick={onSend}>
        <Send className="h-4 w-4" />
      </Button>
    </div>
  );
}
