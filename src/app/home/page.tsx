"use client";

import Link from "next/link";

import { AppShell } from "@/components/layout/AppShell";
import { SectionCard } from "@/components/ui/SectionCard";
import { useAppState } from "@/lib/providers/app-state";

export default function HomePage() {
  const { activeSituations } = useAppState();
  const active = activeSituations[0];

  return (
    <AppShell
      title="Home"
      intro="Show what Unity is handling right now. If nothing is active, show quiet confidence that all looks fine."
    >
      <div className="grid gap-4">
        <SectionCard title={active ? "We're on it" : "Everything looks fine"}>
          {active ? (
            <div className="space-y-2 text-sm text-slate-700">
              <p className="font-medium text-slate-900">{active.summary}</p>
              <p>
                Engineer booked: Tomorrow 9-11am. {active.engineer.name} ({active.engineer.rating} stars).{" "}
                {active.reassurance}
              </p>
              <Link href={`/situations/${active.id}`} className="font-medium text-slate-900 underline">
                See situation details
              </Link>
            </div>
          ) : (
            <p className="text-sm text-slate-700">Everything looks fine. We are keeping an eye on things.</p>
          )}
        </SectionCard>

        <SectionCard title="Recent activity" subtitle="Last 5 actions in plain language">
          <ul className="space-y-2 text-sm text-slate-700">
            <li>✓ Smoke alarm battery sent (3d)</li>
            <li>✓ MOT booked - 14 March (1w)</li>
            <li>✓ Damp check completed (3w)</li>
          </ul>
        </SectionCard>
      </div>
    </AppShell>
  );
}
