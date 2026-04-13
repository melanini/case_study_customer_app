"use client";

import {
  Ban,
  Car,
  CarFront,
  CarTaxiFront,
  Droplets,
  Flame,
  Home,
  KeyRound,
  PiggyBank,
  Shield,
  Sparkles,
  Truck,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DonutChart, MiniBars } from "@/components/visuals/mini-charts";
import type { PolicyCoverageTopic, PolicySummary, PolicyTopicIconId } from "@/lib/domain/types";
import { cn } from "@/lib/utils";

const TOPIC_ICONS: Record<PolicyTopicIconId, LucideIcon> = {
  flame: Flame,
  droplets: Droplets,
  zap: Zap,
  keyRound: KeyRound,
  carFront: CarFront,
  shield: Shield,
  truck: Truck,
  carTaxi: CarTaxiFront,
  gauge: Sparkles,
};

const CHART_COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)"] as const;

const formatChf = new Intl.NumberFormat("de-CH", {
  style: "currency",
  currency: "CHF",
  maximumFractionDigits: 0,
});

function TopicIcon({ id, className }: { id: PolicyTopicIconId; className?: string }) {
  const Icon = TOPIC_ICONS[id] ?? Sparkles;
  return <Icon className={cn("size-5 shrink-0", className)} aria-hidden />;
}

function topicDonutSegments(topics: PolicyCoverageTopic[]) {
  return topics.map((t, i) => ({
    value: t.weight,
    color: CHART_COLORS[i % CHART_COLORS.length]!,
    label: t.label,
  }));
}

function topicBarItems(topics: PolicyCoverageTopic[]) {
  return topics.map((t, i) => ({
    label: t.legendLabel ?? t.label.split(" ")[0] ?? t.label,
    value: t.weight,
    color: CHART_COLORS[i % CHART_COLORS.length]!,
  }));
}

export function PolicyCoverageCard({ policy, className }: { policy: PolicySummary; className?: string }) {
  const totalWeight = policy.topics.reduce((s, t) => s + t.weight, 0) || 1;
  const KindIcon = policy.policyCardKind === "home" ? Home : Car;
  const donutSegments = topicDonutSegments(policy.topics);
  const barItems = topicBarItems(policy.topics);
  const focusGridColumns = policy.topics.map((t) => `${t.weight}fr`).join(" ");
  const ceilingLimit = policy.ceilingLimitChf;
  const ceilingUsed = Math.min(policy.ceilingUsedChf, ceilingLimit);
  const ceilingRemaining = Math.max(0, ceilingLimit - ceilingUsed);
  const usedShare = ceilingLimit > 0 ? ceilingUsed / ceilingLimit : 0;

  return (
    <Card
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-2xl border border-foreground/[0.08] bg-card/95 shadow-md ring-1 ring-foreground/[0.05] backdrop-blur-md md:rounded-3xl",
        className,
      )}
    >
      <CardHeader className="flex flex-col gap-4 border-b border-border/50 bg-muted/10 pb-5">
        <div className="flex min-h-[5.5rem] items-start gap-3">
          <div
            className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-chart-1/15 text-chart-2 ring-1 ring-chart-1/25"
            aria-hidden
          >
            <KindIcon className="size-6" strokeWidth={1.75} />
          </div>
          <div className="min-w-0 flex-1 space-y-1">
            <CardTitle className="font-heading text-lg leading-snug">{policy.coverageType}</CardTitle>
            <CardDescription className="line-clamp-3 min-h-[4.5rem] text-sm leading-relaxed">
              {policy.summary}
            </CardDescription>
          </div>
        </div>

        <section aria-labelledby={`included-${policy.policyCardKind}`} className="flex flex-col gap-4">
          <div className="grid items-start gap-4 sm:grid-cols-[minmax(0,1fr)_auto]">
            <div className="min-h-[4.5rem] space-y-1.5">
              <p id={`included-${policy.policyCardKind}`} className="text-foreground text-sm font-semibold">
                What&apos;s included
              </p>
              <p className="text-muted-foreground text-xs leading-relaxed">
                Situations Unity typically pays or arranges first. Slice sizes show relative claim frequency (demo).
              </p>
            </div>
            <DonutChart
              className="justify-self-center sm:justify-self-end"
              size={100}
              stroke={10}
              segments={donutSegments}
              center={
                <>
                  <span className="text-[0.6rem] uppercase tracking-wide">Cover</span>
                  <span className="text-foreground text-xs font-semibold">mix</span>
                </>
              }
            />
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {policy.topics.map((topic) => (
              <div
                key={topic.id}
                className="flex min-h-[5.75rem] h-full gap-3 rounded-xl border border-border/50 bg-background/60 px-3 py-3 shadow-sm"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted/80 text-chart-2 ring-1 ring-foreground/[0.06]">
                  <TopicIcon id={topic.iconId} className="size-[1.15rem]" />
                </div>
                <div className="min-w-0">
                  <p className="text-foreground text-sm font-medium leading-tight">{topic.label}</p>
                  <p className="text-muted-foreground mt-0.5 text-xs leading-snug">{topic.blurb}</p>
                </div>
              </div>
            ))}
          </div>

          <div
            className="space-y-4 rounded-xl border border-border/50 bg-muted/15 p-3 ring-1 ring-foreground/[0.04]"
            role="group"
            aria-labelledby={`focus-${policy.policyCardKind}`}
          >
            <div className="space-y-1.5">
              <p id={`focus-${policy.policyCardKind}`} className="text-muted-foreground text-[0.65rem] font-medium uppercase tracking-wide">
                Relative focus
              </p>
              <p className="text-muted-foreground text-[0.7rem] leading-snug">
                Overview strip, then vertical bars by category (demo claim mix).
              </p>
            </div>
            <div
              className="grid h-2.5 w-full min-w-0 overflow-hidden rounded-full bg-muted ring-1 ring-foreground/[0.06]"
              style={{ gridTemplateColumns: focusGridColumns }}
              role="img"
              aria-label={policy.topics
                .map((topic, i) => {
                  const pct = Math.round((topic.weight / totalWeight) * 100);
                  return `${topic.label} ${pct} percent`;
                })
                .join(", ")}
            >
              {policy.topics.map((topic, i) => (
                <div
                  key={topic.id}
                  className="min-h-0 min-w-0"
                  style={{ backgroundColor: CHART_COLORS[i % CHART_COLORS.length] }}
                  title={`${topic.label}: about ${Math.round((topic.weight / totalWeight) * 100)}% of typical claims`}
                />
              ))}
            </div>
            <div className="space-y-2 border-t border-border/40 pt-3">
              <p className="text-muted-foreground text-[0.65rem] font-medium uppercase tracking-wide">By category</p>
              <MiniBars items={barItems} barMaxPx={68} chartAreaHeightPx={96} />
            </div>
          </div>
        </section>
      </CardHeader>

      <CardContent className="flex flex-col gap-4 pt-5 text-sm">
        <div className="flex min-h-[9.5rem] flex-wrap items-start gap-4 rounded-2xl bg-gradient-to-br from-chart-1/12 via-transparent to-chart-2/10 px-4 py-4 ring-1 ring-chart-1/20">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-card text-chart-2 shadow-sm ring-1 ring-border/60">
            <PiggyBank className="size-5" strokeWidth={1.75} aria-hidden />
          </div>
          <div className="min-w-0 flex-1 space-y-3">
            <div>
              <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wide">Your financial ceiling</p>
              <p className="font-heading text-2xl font-semibold tracking-tight text-foreground">{policy.limitHeadline}</p>
              <p className="text-muted-foreground text-sm">{policy.limitQualifier}</p>
            </div>
            <div className="space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                <span className="font-medium text-foreground">{formatChf.format(ceilingUsed)} used</span>
                <span className="text-muted-foreground tabular-nums">{formatChf.format(ceilingRemaining)} left</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted ring-1 ring-foreground/[0.06]">
                <div
                  className="h-full rounded-full bg-chart-1 transition-[width]"
                  style={{ width: `${Math.min(100, usedShare * 100)}%` }}
                />
              </div>
              <p className="text-muted-foreground text-[0.7rem] leading-snug">
                {Math.round(usedShare * 100)}% of this cover&apos;s ceiling so far (demo).
              </p>
            </div>
            <p className="text-muted-foreground text-xs leading-relaxed">{policy.limit}</p>
          </div>
        </div>

        <div className="min-h-[10.5rem] rounded-xl border border-destructive/15 bg-destructive/[0.06] px-3 py-3">
          <div className="flex items-start gap-2.5">
            <Ban className="mt-0.5 size-4 shrink-0 text-destructive/80" aria-hidden />
            <div className="min-w-0 space-y-2">
              <div>
                <p className="text-foreground text-xs font-semibold uppercase tracking-wide">Not covered here</p>
                <p className="text-muted-foreground mt-1 text-xs leading-relaxed">{policy.exclusion}</p>
              </div>
              <ul className="space-y-1.5 text-xs leading-relaxed text-foreground">
                {policy.exclusionBullets.map((line) => (
                  <li key={line} className="flex gap-2">
                    <span className="text-muted-foreground shrink-0">•</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
