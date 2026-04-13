"use client";

import Link from "next/link";

import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/badge";
import { PolicyCoverageCard } from "@/components/policy/policy-coverage-card";
import { SectionCard } from "@/components/ui/SectionCard";
import {
  annualCoverageSpendLines,
  memberContractOverview,
  policySummaries,
} from "@/lib/data/mock/fixtures";
import { useAppState } from "@/lib/providers/app-state";

const formatChf = new Intl.NumberFormat("de-CH", {
  style: "currency",
  currency: "CHF",
  maximumFractionDigits: 0,
});

/** Inline colors so bar segments always match legend dots (Tailwind chart bg can miss in some builds). */
const COVERAGE_CHART_COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)"] as const;

export default function MyUnityPage() {
  const { profile } = useAppState();
  const spendTotal = annualCoverageSpendLines.reduce((sum, row) => sum + row.amountChf, 0);
  const spendGridColumns = annualCoverageSpendLines.map((row) => `${row.amountChf}fr`).join(" ");

  return (
    <AppShell
      title="My Unity"
      intro="Administrative home for policy clarity, and advisor contact."
    >
      <div className="grid gap-6">
        <SectionCard
          title="Unity cover this past year"
          subtitle={`Paid or arranged through Unity, ${memberContractOverview.spendWindowLabel}.`}
        >
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-foreground font-heading text-2xl font-semibold tracking-tight">{formatChf.format(spendTotal)}</p>
              <div
                className="grid h-5 w-full min-w-0 overflow-hidden rounded-full bg-muted ring-1 ring-foreground/[0.06]"
                style={{ gridTemplateColumns: spendGridColumns }}
                role="img"
                aria-label={annualCoverageSpendLines
                  .map((row) => {
                    const pct = spendTotal > 0 ? Math.round((row.amountChf / spendTotal) * 100) : 0;
                    return `${row.category} ${formatChf.format(row.amountChf)} (${pct} percent)`;
                  })
                  .join("; ")}
              >
                {annualCoverageSpendLines.map((row, i) => (
                  <div
                    key={row.category}
                    className="min-h-0 min-w-0"
                    style={{ backgroundColor: COVERAGE_CHART_COLORS[i % COVERAGE_CHART_COLORS.length] }}
                    title={`${row.category}: ${formatChf.format(row.amountChf)}`}
                  />
                ))}
              </div>
            </div>
            <ul className="space-y-3">
              {annualCoverageSpendLines.map((row, i) => (
                <li key={row.category} className="flex gap-3 text-sm">
                  <span
                    className="mt-1.5 size-3 shrink-0 rounded-full ring-1 ring-foreground/10"
                    style={{ backgroundColor: COVERAGE_CHART_COLORS[i % COVERAGE_CHART_COLORS.length] }}
                    aria-hidden
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-medium text-foreground">{row.category}</p>
                      <p className="tabular-nums text-foreground">{formatChf.format(row.amountChf)}</p>
                    </div>
                    <p className="text-muted-foreground text-xs leading-relaxed">{row.examples}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="text-muted-foreground flex flex-wrap gap-x-4 gap-y-1 border-t border-border/60 pt-4 text-xs">
              <Link href="/settings/notifications" className="font-medium text-foreground underline-offset-4 hover:underline">
                Notification preferences →
              </Link>
              <Link href="/settings/data-privacy" className="font-medium text-foreground underline-offset-4 hover:underline">
                Data & Privacy Centre →
              </Link>
            </p>
          </div>
        </SectionCard>

        <div className="grid gap-4 lg:grid-cols-2 lg:items-stretch">
          {policySummaries.map((policy) => (
            <PolicyCoverageCard key={policy.coverageType} policy={policy} />
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <SectionCard title="Your contact details" subtitle="What we use for confirmations and engineer visits.">
            {profile ? (
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wide">Name</p>
                  <p className="text-foreground font-medium">
                    {profile.firstName} {profile.lastName}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wide">Email</p>
                  <p className="text-foreground">{profile.email}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wide">Phone</p>
                  <p className="text-foreground">{profile.phone}</p>
                </div>
                <p>
                  <Link href="/settings/account" className="text-chart-2 text-sm font-medium underline-offset-4 hover:underline">
                    Edit in Settings →
                  </Link>
                </p>
              </div>
            ) : (
              <p className="text-muted-foreground text-sm">Loading your details…</p>
            )}
          </SectionCard>

          <SectionCard title="Your contract" subtitle="Fictive renewal snapshot for this prototype.">
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wide">Plan</p>
                <p className="text-foreground font-medium leading-snug">{memberContractOverview.planName}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wide">Policy ref</p>
                <span className="font-mono text-xs text-foreground">{memberContractOverview.policyReference}</span>
              </div>
              <div>
                <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wide">Current term</p>
                <p className="text-foreground">
                  {memberContractOverview.periodStartLabel} – {memberContractOverview.periodEndLabel}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wide">Renews on</p>
                  <p className="text-foreground font-medium">{memberContractOverview.renewalDateLabel}</p>
                </div>
                <Badge variant={memberContractOverview.autoRenew ? "default" : "secondary"}>
                  Auto-renew: {memberContractOverview.autoRenew ? "On" : "Off"}
                </Badge>
              </div>
            </div>
          </SectionCard>
        </div>
      </div>
    </AppShell>
  );
}
