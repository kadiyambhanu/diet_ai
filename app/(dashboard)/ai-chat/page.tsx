"use client";

import { useState } from "react";
import { Leaf } from "lucide-react";
import { ChatBubble } from "@/components/chat/ChatBubble";
import { ChatInput } from "@/components/chat/ChatInput";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";
import { mockChatHistory } from "@/lib/mock-data";
import type { ChatMessage } from "@/lib/types";

const chips = [
  "Can I eat rice at night?",
  "Best protein foods?",
  "Is dosa healthy?",
  "Why am I not losing weight?",
];

export default function AiChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(mockChatHistory);
  const [input, setInput] = useState("");

  function send(text?: string) {
    const body = (text ?? input).trim();
    if (!body) return;
    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: "user",
      content: body,
      createdAt: new Date().toISOString(),
    };
    const reply: ChatMessage = {
      id: `a_${Date.now()}`,
      role: "assistant",
      content:
        "Here’s a quick tip: balance thali meals with extra protein (dal, paneer, curd) and fill half your plate with vegetables. For personalized macros, log today’s meals.",
      createdAt: new Date().toISOString(),
    };
    setMessages((m) => [...m, userMsg, reply]);
    setInput("");
  }

  return (
    <div className="mx-auto flex h-[calc(100vh-8rem)] max-w-3xl flex-col md:h-[calc(100vh-6rem)]">
      <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-card px-4 py-3 dark:border-border">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Leaf className="h-6 w-6" />
        </div>
        <div className="flex-1">
          <p className="font-semibold">AI Nutrition Coach</p>
          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="inline-block h-2 w-2 rounded-full bg-primary" />
            Online
          </p>
        </div>
      </div>

      <div className="mt-4 flex-1 space-y-4 overflow-y-auto rounded-2xl border border-gray-100 bg-surface p-4 dark:border-border">
        {messages.map((m) => (
          <ChatBubble key={m.id} message={m} />
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {chips.map((c) => (
          <Button
            key={c}
            type="button"
            variant="secondary"
            size="sm"
            className="rounded-full"
            onClick={() => send(c)}
          >
            {c}
          </Button>
        ))}
      </div>

      <div className="sticky bottom-0 mt-3 bg-background pb-2 pt-2">
        <ChatInput
          value={input}
          onChange={setInput}
          onSend={() => send()}
          onMic={() =>
            toast({
              title: "Voice",
              description: "Voice input is a demo placeholder.",
            })
          }
        />
      </div>
    </div>
  );
}
