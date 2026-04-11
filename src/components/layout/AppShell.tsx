import type { ReactNode } from "react";

import { BottomTabBar } from "@/components/navigation/BottomTabBar";

export function AppShell({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 pb-10 pt-6 md:px-8">
      <header className="rounded-2xl bg-slate-950 px-6 py-8 text-white shadow-sm">
        <p className="text-xs uppercase tracking-[0.2em] text-amber-300">Unity Handled It</p>
        <h1 className="mt-2 font-serif text-3xl md:text-4xl">{title}</h1>
        <p className="mt-3 max-w-3xl text-sm text-slate-300 md:text-base">{intro}</p>
      </header>
      <main className="mt-6 flex-1">{children}</main>
      <BottomTabBar />
    </div>
  );
}
