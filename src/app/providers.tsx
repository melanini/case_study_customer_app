"use client";

import type { ReactNode } from "react";

import { AppStateProvider } from "@/lib/providers/app-state";

export function Providers({ children }: { children: ReactNode }) {
  return <AppStateProvider>{children}</AppStateProvider>;
}
