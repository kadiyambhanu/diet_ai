"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Leaf, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { mockUser } from "@/lib/mock-data";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: "🏠" },
  { href: "/add-meal", label: "Add Meal", icon: "➕" },
  { href: "/ai-suggestions", label: "AI Suggestions", icon: "🤖" },
  { href: "/ai-chat", label: "AI Chat", icon: "💬" },
  { href: "/nutrition", label: "Analytics", icon: "📊" },
  { href: "/weight-tracker", label: "Weight Tracker", icon: "⚖️" },
  { href: "/profile", label: "Profile", icon: "👤" },
];

type SidebarProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function Sidebar({ open, onOpenChange }: SidebarProps) {
  const pathname = usePathname();

  const linkClass = (href: string) =>
    cn(
      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-accent-foreground",
      pathname === href &&
        "bg-primary/10 text-primary font-semibold ring-1 ring-primary/20",
    );

  return (
    <>
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-gray-100 bg-card transition-transform duration-200 dark:border-border md:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full md:translate-x-0",
        )}
      >
        <div className="flex h-16 items-center gap-2 border-b border-gray-100 px-4 dark:border-border">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Leaf className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold text-primary">NutriAI</span>
        </div>
        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={linkClass(item.href)}
              onClick={() => onOpenChange(false)}
            >
              <span className="text-lg" aria-hidden>
                {item.icon}
              </span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto border-t border-gray-100 p-4 dark:border-border">
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-sm font-semibold">
              {mockUser.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{mockUser.name}</p>
              <p className="truncate text-xs text-muted-foreground">
                {mockUser.email}
              </p>
            </div>
          </div>
          <Button variant="outline" className="w-full gap-2" asChild>
            <Link href="/login">
              <LogOut className="h-4 w-4" />
              Log out
            </Link>
          </Button>
        </div>
      </aside>
      {open && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          aria-label="Close menu"
          onClick={() => onOpenChange(false)}
        />
      )}
    </>
  );
}
