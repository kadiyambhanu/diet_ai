import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/lib/types";

type ChatBubbleProps = {
  message: ChatMessage;
};

export function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.role === "user";
  return (
    <div
      className={cn(
        "flex w-full",
        isUser ? "justify-end" : "justify-start",
      )}
    >
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
          isUser
            ? "bg-primary text-primary-foreground"
            : "border border-gray-100 bg-card text-muted-foreground dark:border-border",
        )}
      >
        {message.content}
      </div>
    </div>
  );
}
