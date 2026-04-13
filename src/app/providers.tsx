"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "next-themes";

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppStateProvider } from "@/lib/providers/app-state";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <TooltipProvider delay={200}>
        <AppStateProvider>
          {children}
          <Toaster position="top-center" richColors closeButton />
        </AppStateProvider>
      </TooltipProvider>
    </ThemeProvider>
  );
}
