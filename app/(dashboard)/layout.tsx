"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface dark:bg-background">
      <Sidebar open={navOpen} onOpenChange={setNavOpen} />
      <div className="flex min-h-screen flex-col md:pl-64">
        <TopBar pathname={pathname} onMenuClick={() => setNavOpen(true)} />
        <main className="flex-1 p-4 pb-24 md:p-8 md:pb-8">{children}</main>
      </div>
    </div>
  );
}
