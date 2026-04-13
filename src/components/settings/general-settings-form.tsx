"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useState, useSyncExternalStore } from "react";

import { SettingsControlRow } from "@/components/settings/SettingsControlRow";
import { Label } from "@/components/ui/label";
import { SectionCard } from "@/components/ui/SectionCard";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

const localeStorageKey = "unity-demo-locale";

function readLocalStorage(key: string, fallback: string) {
  if (typeof window === "undefined") return fallback;
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

const clientSnapshot = () => true;
const serverSnapshot = () => false;
const emptySubscribe = () => () => {};

export function GeneralSettingsForm() {
  const { theme, setTheme } = useTheme();
  const isClient = useSyncExternalStore(emptySubscribe, clientSnapshot, serverSnapshot);
  const [locale, setLocale] = useState(() => readLocalStorage(localeStorageKey, "en-GB"));
  const [analyticsOptIn, setAnalyticsOptIn] = useState(
    () => readLocalStorage("unity-demo-crash-reports", "on") !== "off",
  );

  function persistLocale(next: string) {
    setLocale(next);
    try {
      localStorage.setItem(localeStorageKey, next);
    } catch {
      // ignore
    }
  }

  function persistCrashReports(next: boolean) {
    setAnalyticsOptIn(next);
    try {
      localStorage.setItem("unity-demo-crash-reports", next ? "on" : "off");
    } catch {
      // ignore
    }
  }

  return (
    <div className="grid gap-6">
      <SectionCard title="Appearance">
        <div className="space-y-2">
          <Label htmlFor="theme-mode">Theme</Label>
          <select
            id="theme-mode"
            disabled={!isClient}
            className="h-8 w-full max-w-md rounded-lg border border-input bg-transparent px-2.5 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-60 dark:bg-input/30"
            value={isClient ? (theme ?? "system") : "system"}
            onChange={(e) => setTheme(e.target.value)}
          >
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>
      </SectionCard>

      <SectionCard title="Language and region">
        <div className="space-y-2">
          <label htmlFor="locale" className="text-sm font-medium text-foreground">
            App language
          </label>
          <select
            id="locale"
            className="h-8 w-full max-w-md rounded-lg border border-input bg-transparent px-2.5 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:bg-input/30"
            value={locale}
            onChange={(e) => persistLocale(e.target.value)}
          >
            <option value="en-GB">English (UK)</option>
            <option value="en-US">English (US)</option>
            <option value="cy">Cymraeg (Welsh)</option>
          </select>
        </div>
      </SectionCard>

      <SectionCard title="Diagnostics">
        <SettingsControlRow
          title="Share crash and performance diagnostics"
          action={<Switch checked={analyticsOptIn} onCheckedChange={(v) => persistCrashReports(v)} />}
        />
      </SectionCard>

      <SectionCard title="Support and policies">
        <ul className="grid gap-2 text-sm">
          <li>
            <Link href="/accessibility" className={cn("text-primary underline-offset-4 hover:underline")}>
              Accessibility
            </Link>
          </li>
          <li>
            <Link href="/roadmap" className="text-primary underline-offset-4 hover:underline">
              Roadmap and feedback
            </Link>
          </li>
        </ul>
      </SectionCard>
    </div>
  );
}
