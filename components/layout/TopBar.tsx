"use client";

import { Menu, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const titles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/add-meal": "Add Meal",
  "/ai-suggestions": "AI Suggestions",
  "/ai-chat": "AI Chat",
  "/nutrition": "Analytics",
  "/weight-tracker": "Weight Tracker",
  "/profile": "Profile",
};

type TopBarProps = {
  pathname: string;
  onMenuClick: () => void;
};

export function TopBar({ pathname, onMenuClick }: TopBarProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const title = titles[pathname] ?? "NutriAI";

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-gray-100 bg-background/95 px-4 backdrop-blur dark:border-border md:px-8">
      <Button
        variant="outline"
        size="icon"
        className="md:hidden"
        type="button"
        onClick={onMenuClick}
        aria-label="Open navigation"
      >
        <Menu className="h-5 w-5" />
      </Button>
      <h1 className="text-lg font-semibold tracking-tight">{title}</h1>
      <div className="ml-auto flex items-center gap-2">
        {mounted && (
          <Button
            variant="outline"
            size="icon"
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>
        )}
      </div>
    </header>
  );
}
