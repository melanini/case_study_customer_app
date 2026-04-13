"use client";

import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionCard } from "@/components/ui/SectionCard";
import { useAppState } from "@/lib/providers/app-state";

export default function ExchangePage() {
  const { profile, setExchangeOptIn } = useAppState();
  const active = profile?.exchangeOptIn;

  return (
    <AppShell
      title="The Exchange"
      intro="Participation model with explicit customer control, transparency, and anonymized contributions."
    >
      <div className="grid gap-6">
        <SectionCard
          title={active ? "Exchange is active" : "Exchange is not active"}
          subtitle="The tab appears only after explicit opt-in."
        >
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={active ? "default" : "secondary"}>{active ? "Opted in" : "Not opted in"}</Badge>
          </div>
          <p className="text-muted-foreground mt-4 text-sm leading-relaxed">
            What you share is anonymized before it leaves your home. Unity sees patterns, not your personal data.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button onClick={() => void setExchangeOptIn(true)}>Opt in</Button>
            <Button variant="outline" onClick={() => void setExchangeOptIn(false)}>
              Leave Exchange
            </Button>
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}
