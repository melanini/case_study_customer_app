"use client";

import Link from "next/link";

import { AppShell } from "@/components/layout/AppShell";
import { SectionCard } from "@/components/ui/SectionCard";
import { SpecTable } from "@/components/ui/SpecTable";
import { policySummaries } from "@/lib/data/mock/fixtures";
import { useAppState } from "@/lib/providers/app-state";

export default function MyUnityPage() {
  const { preferences, updatePreferences } = useAppState();

  return (
    <AppShell
      title="My Unity"
      intro="Administrative home for policy clarity, advisor contact, and communication controls."
    >
      <div className="grid gap-4">
        <SectionCard title="Policy summary in plain English">
          <SpecTable
            headers={["Coverage", "Summary", "Limit", "Exclusion"]}
            rows={policySummaries.map((policy) => [policy.coverageType, policy.summary, policy.limit, policy.exclusion])}
          />
        </SectionCard>

        <SectionCard title="Communication preferences">
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="rounded-full bg-slate-100 px-3 py-1">Push: {preferences?.allowPush ? "On" : "Off"}</span>
            <span className="rounded-full bg-slate-100 px-3 py-1">SMS: {preferences?.allowSms ? "On" : "Off"}</span>
            <span className="rounded-full bg-slate-100 px-3 py-1">
              Nudges: {preferences?.allowNudges ? "On" : "Off"}
            </span>
            <button
              type="button"
              onClick={() => void updatePreferences({ allowNudges: !preferences?.allowNudges })}
              className="rounded-lg border border-slate-300 px-3 py-2"
            >
              Toggle nudge opt-in
            </button>
          </div>
        </SectionCard>

        <SectionCard title="Data and Privacy">
          <Link href="/data-privacy" className="text-sm font-medium underline">
            Open Data and Privacy Centre
          </Link>
        </SectionCard>
      </div>
    </AppShell>
  );
}
