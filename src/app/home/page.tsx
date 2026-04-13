"use client";

import Link from "next/link";
import { useMemo } from "react";
import {
  ArrowRight,
  Bell,
  Car,
  CheckCircle2,
  Droplets,
  Gift,
  Home,
  Info,
  ListTodo,
  Search,
  Shield,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";

import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SectionCard } from "@/components/ui/SectionCard";
import { DonutChart, DonutLegend, MiniBars, ProgressRing, Sparkline } from "@/components/visuals/mini-charts";
import { carSignalRules, homeIoTDevices, homeSignalRules, recentActivity } from "@/lib/data/mock/fixtures";
import type { HomeIoTDevice, Situation } from "@/lib/domain/types";
import { useAppState } from "@/lib/providers/app-state";
import { cn } from "@/lib/utils";

const CHART = {
  gold: "var(--chart-1)",
  navy: "var(--chart-2)",
  mid: "var(--chart-3)",
  soft: "var(--chart-4)",
  deep: "var(--chart-5)",
} as const;

const cardShell =
  "overflow-hidden rounded-2xl border border-border/50 bg-card shadow-sm transition-shadow hover:shadow-md";

const cardHeaderClass = "border-b border-border/40 bg-muted/30 px-5 pb-3.5 pt-5";

const cardBodyClass = "p-5 md:p-6";

function iotHealthRollup(devices: HomeIoTDevice[]) {
  let connected = 0;
  let degraded = 0;
  let offline = 0;
  for (const d of devices) {
    if (d.health === "connected") {
      connected += 1;
    } else if (d.health === "degraded") {
      degraded += 1;
    } else {
      offline += 1;
    }
  }
  return { connected, degraded, offline, total: devices.length };
}

function deviceDonutSegments(devices: HomeIoTDevice[]) {
  const r = iotHealthRollup(devices);
  return [
    { label: "Healthy", value: r.connected, color: CHART.mid },
    { label: "Degraded", value: r.degraded, color: CHART.soft },
    { label: "Offline", value: r.offline, color: "var(--destructive)" },
  ].filter((s) => s.value > 0);
}

function watchOnlyPathCount() {
  return [...homeSignalRules, ...carSignalRules].filter((r) => r.triggerType === "watch-only").length;
}

function HandledSituationRow({ situation }: { situation: Situation }) {
  return (
    <div className="bg-card flex gap-3.5 rounded-xl border border-border/50 border-l-4 border-l-chart-3/70 p-4 shadow-sm">
      <div className="bg-chart-3/12 text-chart-3 flex size-10 shrink-0 items-center justify-center rounded-lg">
        <CheckCircle2 className="size-5" aria-hidden />
      </div>
      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="border-chart-3/30 bg-chart-3/8 text-foreground text-[0.65rem] font-medium">
            FYI
          </Badge>
          <span className="text-muted-foreground text-xs tabular-nums">{situation.detectedAt}</span>
        </div>
        <p className="text-foreground text-[0.9375rem] font-medium leading-snug">{situation.summary}</p>
        <p className="text-muted-foreground text-sm leading-relaxed">
          <span className="text-foreground font-medium">{situation.reassurance}</span>
        </p>
        <Link
          href={`/situations/${situation.id}`}
          className="text-primary inline-flex items-center gap-1 text-xs font-semibold underline-offset-4 hover:underline"
        >
          View details <ArrowRight className="size-3" aria-hidden />
        </Link>
      </div>
    </div>
  );
}

function ActionSituationRow({ situation }: { situation: Situation }) {
  const nudge = situation.slotNudge;
  if (!nudge) {
    return null;
  }
  return (
    <div className="bg-card flex gap-3.5 rounded-xl border border-border/50 border-l-4 border-l-primary p-4 shadow-sm">
      <div className="bg-primary/12 text-primary flex size-10 shrink-0 items-center justify-center rounded-lg">
        <ListTodo className="size-5" aria-hidden />
      </div>
      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="bg-primary text-primary-foreground text-[0.65rem] font-medium hover:bg-primary/90">Your turn</Badge>
          <span className="text-muted-foreground text-xs tabular-nums">{situation.detectedAt}</span>
        </div>
        <p className="text-foreground text-[0.9375rem] font-medium leading-snug">{situation.summary}</p>
        <p className="text-muted-foreground text-sm leading-relaxed">{nudge.contextLine}</p>
        <p className="text-foreground text-sm leading-relaxed">
          Suggested window: <span className="font-semibold">{nudge.suggestedWindow}</span>
          {" — "}
          {nudge.calendarNote}{" "}
          <span className="font-medium text-primary">{situation.reassurance}</span>
        </p>
        <Button
          size="sm"
          className="mt-1 w-full rounded-lg bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 sm:w-auto"
          render={<Link href={`/situations/${situation.id}`} />}
        >
          {nudge.ctaLabel}
        </Button>
      </div>
    </div>
  );
}

const quickLinks = [
  { href: "/yours-to-use", label: "Yours to use", sub: "Benefits", icon: Gift, iconBg: "bg-chart-1/12 text-chart-1 ring-chart-1/20" },
  { href: "/my-home", label: "My home", sub: "Signals", icon: Home, iconBg: "bg-chart-4/12 text-chart-4 ring-chart-4/20" },
  { href: "/my-car", label: "My car", sub: "Care", icon: Car, iconBg: "bg-chart-3/12 text-chart-3 ring-chart-3/20" },
  { href: "/notifications", label: "Updates", sub: "Inbox", icon: Bell, iconBg: "bg-chart-2/12 text-chart-2 ring-chart-2/20" },
] as const;

export default function HomePage() {
  const { activeSituations, profile } = useAppState();
  const awaitingYou = useMemo(() => activeSituations.filter((s) => Boolean(s.slotNudge)), [activeSituations]);
  const unityHandledOpen = useMemo(() => activeSituations.filter((s) => !s.slotNudge), [activeSituations]);
  const hasOpenSituations = activeSituations.length > 0;
  const needsYourTap = awaitingYou.length > 0;

  const touchpointsThisWeek = [2, 3, 3, 4, 5, 4, 6];
  const setupProgress = profile?.hasCompletedOnboarding ? 1 : 0.42;
  const watchPaths = watchOnlyPathCount();
  const handledScore = unityHandledOpen.length + recentActivity.length;
  const outlookSegments = useMemo(() => {
    const segments = [
      { label: "Handled or closed", value: Math.max(handledScore, 1), color: CHART.mid },
      { label: "Waits on you", value: awaitingYou.length, color: CHART.gold },
      { label: "Quiet monitoring", value: Math.max(watchPaths, 1), color: CHART.soft },
    ].filter((s) => s.value > 0);
    return segments.length ? segments : [{ label: "All clear", value: 1, color: CHART.mid }];
  }, [handledScore, awaitingYou.length, watchPaths]);

  const deviceSegments = useMemo(() => deviceDonutSegments(homeIoTDevices), []);
  const iotRollup = iotHealthRollup(homeIoTDevices);

  const headline = needsYourTap
    ? `${awaitingYou.length === 1 ? "One item" : `${awaitingYou.length} items`} need a quick tap from you.`
    : hasOpenSituations
      ? "Unity is handling open items — nothing required on your side right now."
      : "Everything looks fine today — here’s how Unity has been helping.";

  return (
    <AppShell
      title="Overview Dashboard"
      intro="What Unity handled, what needs you, and a quick read on devices and signals — all in one place."
    >
      <div className="grid gap-6 md:gap-8">
        <section className="rounded-2xl border border-border/50 bg-gradient-to-br from-muted/50 via-card to-card p-5 shadow-sm md:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex min-w-0 flex-1 items-center gap-4">
              <div className="relative size-14 shrink-0">
                <ProgressRing value={setupProgress} size={56} stroke={4} className="size-14" />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="font-heading text-xs font-semibold text-foreground tabular-nums">{Math.round(setupProgress * 100)}</span>
                </div>
              </div>
              <div className="min-w-0 space-y-1">
                <p className="text-muted-foreground text-sm">Hello {profile?.firstName ?? "there"}</p>
                <p className="font-heading text-balance text-lg font-semibold tracking-tight text-foreground md:text-xl">{headline}</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="icon"
              className="size-11 shrink-0 rounded-xl border-border/60 bg-card/80 shadow-none hover:bg-muted/50"
              render={<Link href="/notifications" />}
              aria-label="Notifications"
            >
              <Bell className="size-5" />
            </Button>
          </div>
        </section>

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          <div className="flex items-start gap-3 rounded-xl border border-border/50 bg-muted/25 p-4 md:p-5">
            <div className="bg-chart-3/15 text-chart-3 flex size-9 shrink-0 items-center justify-center rounded-lg">
              <Info className="size-4" aria-hidden />
            </div>
            <div className="min-w-0 space-y-1">
              <p className="font-heading text-sm font-semibold text-foreground">Handled for you (FYI)</p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Bookings and fixes Unity already arranged — read-only unless you open a thread.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl border border-border/50 bg-muted/25 p-4 md:p-5">
            <div className="bg-primary/12 text-primary flex size-9 shrink-0 items-center justify-center rounded-lg">
              <Shield className="size-4" aria-hidden />
            </div>
            <div className="min-w-0 space-y-1">
              <p className="font-heading text-sm font-semibold text-foreground">Needs your tap</p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Approvals, slot picks, and confirmations show in “Your turn” so nothing hides in email.
              </p>
            </div>
          </div>
        </div>

        <div className={cn(cardShell, "flex items-center gap-2 px-4 py-3")}>
          <Search className="text-muted-foreground size-4 shrink-0" aria-hidden />
          <Input
            readOnly
            placeholder="Search coverage, situations, benefits…"
            className="h-10 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0 md:text-sm"
          />
          <Button type="button" variant="ghost" size="icon" className="size-9 shrink-0 rounded-lg" aria-label="Filters (demo)">
            <SlidersHorizontal className="size-4" />
          </Button>
        </div>

        <div className="grid gap-4 lg:grid-cols-2 lg:items-stretch">
          <Card className={cn(cardShell, "flex h-full flex-col")}>
            <CardHeader className={cardHeaderClass}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-1">
                  <CardTitle className="font-heading text-lg font-semibold tracking-tight">Handled for you</CardTitle>
                  <CardDescription className="text-sm leading-relaxed">Proactive bookings and resolutions — informational only.</CardDescription>
                </div>
                <Badge variant="outline" className="border-chart-3/30 shrink-0 bg-chart-3/10 text-[0.65rem] font-medium">
                  FYI
                </Badge>
              </div>
            </CardHeader>
            <CardContent className={cn(cardBodyClass, "flex flex-1 flex-col space-y-4")}>
              {unityHandledOpen.length === 0 && recentActivity.length === 0 ? (
                <div className="bg-muted/20 flex flex-col gap-4 rounded-xl border border-border/40 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <div className="bg-chart-3/12 text-chart-3 flex size-10 shrink-0 items-center justify-center rounded-lg">
                      <Sparkles className="size-5" aria-hidden />
                    </div>
                    <div>
                      <p className="font-heading text-base font-semibold">Quiet on open jobs</p>
                      <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                        No live engineer bookings on file. Recent closures still show under activity below.
                      </p>
                    </div>
                  </div>
                  <Sparkline values={touchpointsThisWeek} width={128} height={36} stroke={CHART.mid} className="shrink-0 opacity-80" />
                </div>
              ) : null}

              {unityHandledOpen.map((s) => (
                <HandledSituationRow key={s.id} situation={s} />
              ))}

              {recentActivity.length > 0 ? (
                <div className="space-y-2">
                  <p className="text-muted-foreground text-xs font-medium tracking-wide">Recently completed</p>
                  <ul className="space-y-1.5">
                    {recentActivity.map((item) => (
                      <li
                        key={item.id}
                        className="border-border/40 bg-muted/10 flex items-start gap-2.5 rounded-lg border px-3 py-2.5 text-sm"
                      >
                        <CheckCircle2 className="text-chart-3 mt-0.5 size-4 shrink-0 opacity-90" aria-hidden />
                        <span className="text-muted-foreground min-w-0 leading-snug">
                          <span className="text-foreground font-medium">{item.label}</span>{" "}
                          <span className="text-muted-foreground/90 text-xs tabular-nums">· {item.relativeDate}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </CardContent>
          </Card>

          <Card className={cn(cardShell, "flex h-full flex-col")}>
            <CardHeader className={cardHeaderClass}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-1">
                  <CardTitle className="font-heading text-lg font-semibold tracking-tight">Your turn</CardTitle>
                  <CardDescription className="text-sm leading-relaxed">Open items that only move forward with you.</CardDescription>
                </div>
                {awaitingYou.length > 0 ? (
                  <Badge className="shrink-0 bg-primary px-2.5 text-primary-foreground text-xs font-semibold">{awaitingYou.length} open</Badge>
                ) : (
                  <Badge variant="secondary" className="shrink-0 text-xs font-medium">
                    None
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className={cn(cardBodyClass, "flex flex-1 flex-col space-y-4")}>
              {awaitingYou.length === 0 ? (
                <div className="bg-muted/20 flex flex-col gap-4 rounded-xl border border-border/40 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <div className="bg-primary/12 text-primary flex size-10 shrink-0 items-center justify-center rounded-lg">
                      <Droplets className="size-5" aria-hidden />
                    </div>
                    <div>
                      <p className="font-heading text-base font-semibold">Nothing waiting</p>
                      <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                        When a partner slot or approval is needed, it will appear here with a single clear next step.
                      </p>
                    </div>
                  </div>
                  <Sparkline values={[1, 1, 2, 2, 2, 3, 3]} width={128} height={36} stroke={CHART.gold} className="shrink-0 opacity-80" />
                </div>
              ) : (
                awaitingYou.map((s) => <ActionSituationRow key={s.id} situation={s} />)
              )}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:items-stretch">
          <Card className={cn(cardShell, "flex h-full flex-col")}>
            <CardHeader className={cn(cardHeaderClass, "space-y-1")}>
              <CardTitle className="font-heading text-base font-semibold tracking-tight">Attention mix</CardTitle>
              <CardDescription className="text-sm leading-relaxed">Handled vs waiting vs watch-only (sample split).</CardDescription>
            </CardHeader>
            <CardContent className={cn(cardBodyClass, "flex flex-1 flex-col items-center justify-center gap-5 sm:flex-row sm:items-center")}>
              <DonutChart
                segments={outlookSegments}
                size={108}
                stroke={10}
                center={<span className="text-[0.65rem] font-semibold uppercase tracking-wide text-muted-foreground">Mix</span>}
              />
              <DonutLegend segments={outlookSegments} className="w-full min-w-0 sm:flex-1" />
            </CardContent>
          </Card>

          <Card className={cn(cardShell, "flex h-full flex-col")}>
            <CardHeader className={cn(cardHeaderClass, "space-y-2")}>
              <CardTitle className="font-heading text-base font-semibold tracking-tight">Home devices</CardTitle>
              <div className="text-muted-foreground flex flex-wrap gap-x-3 gap-y-1 text-xs tabular-nums">
                <span>
                  <span className="text-foreground font-medium">{iotRollup.total}</span> connected
                </span>
                <span>
                  <span className="text-foreground font-medium">{iotRollup.connected}</span> healthy
                </span>
                <span>
                  <span className="text-foreground font-medium">{iotRollup.degraded}</span> degraded
                </span>
                <span>
                  <span className="text-foreground font-medium">{iotRollup.offline}</span> offline
                </span>
              </div>
            </CardHeader>
            <CardContent className={cn(cardBodyClass, "flex flex-1 flex-col items-center justify-center gap-5 sm:flex-row sm:items-center")}>
              <DonutChart
                segments={deviceSegments.length ? deviceSegments : [{ label: "None", value: 1, color: "var(--muted-foreground)" }]}
                size={108}
                stroke={10}
                center={<span className="text-[0.65rem] font-semibold uppercase tracking-wide text-muted-foreground">IoT</span>}
              />
              <DonutLegend segments={deviceSegments.length ? deviceSegments : [{ label: "No devices", value: 1, color: "var(--muted)" }]} className="w-full min-w-0 sm:flex-1" />
            </CardContent>
          </Card>

          <Card className={cn(cardShell, "flex h-full flex-col sm:col-span-2 lg:col-span-1")}>
            <CardHeader className={cn(cardHeaderClass, "space-y-1")}>
              <CardTitle className="font-heading text-base font-semibold tracking-tight">Signal coverage</CardTitle>
              <CardDescription className="text-sm leading-relaxed">Proactive rules wired in the app — home vs car.</CardDescription>
            </CardHeader>
            <CardContent className={cn(cardBodyClass, "flex flex-1 items-end")}>
              <MiniBars
                items={[
                  { label: "Home", value: homeSignalRules.length, color: CHART.navy },
                  { label: "Car", value: carSignalRules.length, color: CHART.gold },
                ]}
                barMaxPx={56}
                chartAreaHeightPx={72}
                className="w-full max-w-md sm:max-w-none"
              />
            </CardContent>
          </Card>
        </div>

        <section className="space-y-3">
          <div className="flex items-center justify-between gap-3 px-0.5">
            <h2 className="font-heading text-base font-semibold tracking-tight text-foreground">Shortcuts</h2>
            <Link
              href="/my-unity"
              className="text-muted-foreground hover:text-foreground text-xs font-medium underline-offset-4 transition-colors hover:underline"
            >
              My Unity
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {quickLinks.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.href} className="min-w-0">
                  <Link
                    href={item.href}
                    className="border-border/50 bg-card hover:border-border hover:bg-muted/20 flex min-h-[5.5rem] flex-col gap-3 rounded-xl border p-4 shadow-sm transition-colors"
                  >
                    <div className={cn("flex size-10 items-center justify-center rounded-lg ring-1 ring-inset", item.iconBg)}>
                      <Icon className="size-5" aria-hidden />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold leading-tight text-foreground">{item.label}</p>
                      <p className="text-muted-foreground truncate text-xs">{item.sub}</p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <SectionCard
          title="Recent activity"
          subtitle="Things Unity has already wrapped up — what happened and when."
          className={cardShell}
        >
          <ul className="divide-border/50 divide-y">
            {recentActivity.map((item) => (
              <li key={item.id} className="flex gap-3 py-3.5 first:pt-0 last:pb-0">
                <CheckCircle2 className="text-chart-3 mt-0.5 size-4 shrink-0 opacity-90" aria-hidden />
                <div className="min-w-0 flex-1">
                  <p className="text-foreground text-sm font-medium leading-snug">{item.label}</p>
                  <p className="text-muted-foreground mt-0.5 text-xs tabular-nums">{item.relativeDate}</p>
                </div>
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>
    </AppShell>
  );
}
