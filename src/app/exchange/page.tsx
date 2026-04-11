"use client";

import { AppShell } from "@/components/layout/AppShell";
import { SectionCard } from "@/components/ui/SectionCard";
import { useAppState } from "@/lib/providers/app-state";

export default function ExchangePage() {
  const { profile, setExchangeOptIn } = useAppState();

  return (
    <AppShell
      title="The Exchange"
      intro="Participation model with explicit customer control, transparency, and anonymized contributions."
    >
      <div className="grid gap-4">
        <SectionCard
          title={profile?.exchangeOptIn ? "Exchange is active" : "Exchange is not active"}
          subtitle="The tab appears only after explicit opt-in."
        >
          <p className="text-sm text-slate-700">
            What you share is anonymized before it leaves your home. Unity sees patterns, not your personal data.
          </p>
          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={() => void setExchangeOptIn(true)}
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm text-amber-200"
            >
              Opt in
            </button>
            <button
              type="button"
              onClick={() => void setExchangeOptIn(false)}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm"
            >
              Leave Exchange
            </button>
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}
