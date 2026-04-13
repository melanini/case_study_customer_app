"use client";

import type { ReactNode } from "react";

import { AppSidebar } from "@/components/layout/app-sidebar";
import { BottomTabBar } from "@/components/navigation/BottomTabBar";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export function UnityAppChrome({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-10 flex flex-col gap-1 border-b bg-background/80 px-4 py-3 backdrop-blur supports-[backdrop-filter]:bg-background/70 md:flex-row md:items-center md:gap-4 md:px-6">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <Separator orientation="vertical" className="hidden h-6 md:block" />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="font-heading text-xl font-semibold tracking-tight text-foreground md:text-2xl">{title}</h1>
            <p className="text-muted-foreground line-clamp-2 text-sm leading-snug md:line-clamp-1">{intro}</p>
          </div>
        </header>
        <div className="relative flex flex-1 flex-col gap-6 px-4 py-6 pb-28 md:px-6 md:pb-8">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_0%_-10%,color-mix(in_oklch,var(--chart-1)_22%,transparent),transparent_55%),radial-gradient(ellipse_90%_60%_at_100%_0%,color-mix(in_oklch,var(--primary)_08%,transparent),transparent_50%),radial-gradient(ellipse_70%_50%_at_50%_100%,color-mix(in_oklch,var(--chart-2)_10%,transparent),transparent_45%)]"
          />
          <div className="relative z-0 flex flex-1 flex-col gap-6">{children}</div>
        </div>
        <BottomTabBar />
      </SidebarInset>
    </SidebarProvider>
  );
}
