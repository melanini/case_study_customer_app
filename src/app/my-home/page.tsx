"use client";

import { startTransition, useCallback, useEffect, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Check,
  DoorOpen,
  Droplets,
  Flame,
  Gauge,
  Plus,
  Router,
  ShieldAlert,
  Sparkles,
  Thermometer,
  X,
} from "lucide-react";
import { toast } from "sonner";

import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { homeIoTDevices, homeSignalRules } from "@/lib/data/mock/fixtures";
import type { HomeIoTConnectionHealth, HomeIoTDevice, HomeSignalRule, TriggerType } from "@/lib/domain/types";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "unity-my-home-rules-v1";

const HANDLING_OPTIONS: { value: TriggerType; label: string; description: string }[] = [
  { value: "auto-book", label: "Book automatically", description: "Unity books vetted partners and aligns with your diary where possible." },
  { value: "offered", label: "Ask me first", description: "Unity proposes the next step and waits for your approval before booking." },
  { value: "watch-only", label: "Watch only", description: "We monitor the signal quietly and only act if the pattern persists." },
  { value: "notified", label: "Notify me only", description: "We send a clear heads-up; no automatic booking unless you ask." },
];

function mergeWithDefaults(saved: unknown): HomeSignalRule[] {
  if (!Array.isArray(saved)) {
    return homeSignalRules.map((r) => ({ ...r }));
  }
  return homeSignalRules.map((base) => {
    const row = saved.find(
      (item): item is Partial<HomeSignalRule> =>
        typeof item === "object" && item !== null && "signal" in item && (item as HomeSignalRule).signal === base.signal,
    );
    if (!row) {
      return { ...base };
    }
    return {
      ...base,
      action: typeof row.action === "string" ? row.action : base.action,
      triggerType: isHomeHandling(row.triggerType) ? row.triggerType : base.triggerType,
      customerMessage: typeof row.customerMessage === "string" ? row.customerMessage : base.customerMessage,
      sourceDevice: typeof row.sourceDevice === "string" ? row.sourceDevice : base.sourceDevice,
    };
  });
}

function isHomeHandling(value: unknown): value is TriggerType {
  return value === "auto-book" || value === "offered" || value === "watch-only" || value === "notified";
}

function triggerBadgeVariant(trigger: TriggerType): "default" | "destructive" | "outline" | "secondary" {
  if (trigger === "auto-book") {
    return "default";
  }
  if (trigger === "offered" || trigger === "notified") {
    return "secondary";
  }
  if (trigger === "watch-only") {
    return "outline";
  }
  return "outline";
}

function triggerBadgeLabel(trigger: TriggerType): string {
  switch (trigger) {
    case "auto-book":
      return "Books for you";
    case "offered":
      return "Needs approval";
    case "watch-only":
      return "Watch only";
    case "notified":
      return "Notify only";
    default:
      return trigger.replace(/-/g, " ");
  }
}

function cardIconForSignal(signal: string) {
  const s = signal.toLowerCase();
  if (s.includes("boiler") || s.includes("oil") || s.includes("heating")) {
    return Flame;
  }
  if (signal.toLowerCase().includes("humidity")) {
    return Droplets;
  }
  if (signal.toLowerCase().includes("anomalous")) {
    return Activity;
  }
  return Activity;
}

function iconForDeviceKind(kind: HomeIoTDevice["kind"]): LucideIcon {
  switch (kind) {
    case "thermostat":
      return Thermometer;
    case "humidity":
      return Droplets;
    case "smoke":
      return ShieldAlert;
    case "hub":
      return Router;
    case "boiler-bridge":
      return Gauge;
    case "other":
    default:
      return DoorOpen;
  }
}

function healthLabel(health: HomeIoTConnectionHealth): string {
  switch (health) {
    case "connected":
      return "Healthy";
    case "degraded":
      return "Degraded";
    case "offline":
      return "Offline";
    default:
      return health;
  }
}

function healthStyles(health: HomeIoTConnectionHealth): string {
  switch (health) {
    case "connected":
      return "border-chart-3/35 bg-chart-3/10 text-foreground";
    case "degraded":
      return "border-chart-4/40 bg-chart-4/12 text-foreground";
    case "offline":
      return "border-destructive/35 bg-destructive/10 text-destructive";
    default:
      return "border-border bg-muted text-muted-foreground";
  }
}

function deviceHealthCounts(devices: HomeIoTDevice[]) {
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
  return { total: devices.length, connected, degraded, offline };
}

function proactiveDisplayOrder(a: HomeSignalRule, b: HomeSignalRule): number {
  const rank = (s: string) => {
    if (s === "Oil heating burner fault") {
      return 0;
    }
    if (s === "Humidity spike (48hrs)") {
      return 1;
    }
    if (s === "Single anomalous reading") {
      return 2;
    }
    return 9;
  };
  return rank(a.signal) - rank(b.signal);
}

const HEATING_ENGINEER_BOOKING_EXAMPLE = {
  partner: "Unity-approved heating engineer",
  detail: "Zürich area · Oil & dual-fuel systems",
  when: "Tomorrow morning",
  calendarMatches: true,
  calendarDetail: "Fits your usual morning window before work.",
} as const;

const HUMIDITY_BOOKING_EXAMPLE = {
  partner: "Damp remediation assessor · Unity network",
  area: "Video triage first, then on-site if needed",
  when: "This week — please confirm slot",
  calendarMatches: false,
  calendarDetail: "We’ll align the visit once you confirm the suggested window.",
} as const;

export default function MyHomePage() {
  const [rules, setRules] = useState<HomeSignalRule[]>(() => homeSignalRules.map((r) => ({ ...r })));
  const [dirty, setDirty] = useState(false);
  const deviceStats = deviceHealthCounts(homeIoTDevices);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const next = mergeWithDefaults(JSON.parse(raw) as unknown);
        startTransition(() => {
          setRules(next);
        });
      }
    } catch {
      // ignore corrupt storage
    }
  }, []);

  const patchRule = useCallback((signal: string, patch: Partial<HomeSignalRule>) => {
    setDirty(true);
    setRules((prev) => prev.map((row) => (row.signal === signal ? { ...row, ...patch } : row)));
  }, []);

  function savePreferences() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(rules));
      setDirty(false);
      toast.success("Home preferences saved.");
    } catch {
      toast.error("Could not save preferences.");
    }
  }

  function resetToDefaults() {
    setRules(homeSignalRules.map((r) => ({ ...r })));
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setDirty(false);
    toast.message("Restored default Unity behaviour.");
  }

  return (
    <AppShell
      title="My Home"
      intro="Property health view framed around prevention and useful actions, never around insurer risk scoring."
    >
      <div className="grid gap-6">
        <section className="space-y-4">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-heading text-foreground text-xl font-semibold tracking-tight">Proactive actions</h2>
              <p className="text-muted-foreground max-w-2xl text-sm leading-relaxed">
                What Unity is doing for your home today, driven by the handling you set below.
              </p>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground text-xs sm:text-sm">
              <Sparkles className="size-4 shrink-0 text-chart-1" aria-hidden />
              <span>Updates when you change handling below.</span>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {[...rules].sort(proactiveDisplayOrder).map((rule) => {
              const Icon = cardIconForSignal(rule.signal);
              const header = (
                <CardHeader className="border-b border-border/50 bg-muted/15 pb-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
                      <Icon className="size-5" aria-hidden />
                    </div>
                    <div className="min-w-0 flex-1 space-y-2">
                      <CardTitle className="font-heading text-base leading-snug">{rule.signal}</CardTitle>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant={triggerBadgeVariant(rule.triggerType)}>{triggerBadgeLabel(rule.triggerType)}</Badge>
                        <span className="text-muted-foreground text-xs">{rule.sourceDevice}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
              );

              if (rule.signal === "Oil heating burner fault") {
                return (
                  <Card
                    key={rule.signal}
                    className="overflow-hidden rounded-2xl border border-foreground/[0.08] bg-card/95 shadow-sm ring-1 ring-foreground/[0.04] backdrop-blur-md md:rounded-3xl"
                  >
                    {header}
                    <CardContent className="space-y-4 pt-5">
                      {rule.triggerType === "watch-only" ? (
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          Unity is monitoring this signal only. No booking is active until you switch handling or the
                          pattern worsens.
                        </p>
                      ) : (
                        <dl className="space-y-3 text-sm">
                          <div>
                            <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">Engineer</dt>
                            <dd className="text-foreground mt-0.5 font-medium">{HEATING_ENGINEER_BOOKING_EXAMPLE.partner}</dd>
                            <dd className="text-muted-foreground mt-0.5 text-xs">{HEATING_ENGINEER_BOOKING_EXAMPLE.detail}</dd>
                          </div>
                          <div>
                            <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">When</dt>
                            <dd className="text-foreground mt-0.5">{HEATING_ENGINEER_BOOKING_EXAMPLE.when}</dd>
                          </div>
                          <div>
                            <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">Your calendar</dt>
                            <dd className="mt-1 flex flex-col gap-1">
                              <span
                                className={cn(
                                  "inline-flex w-fit items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium",
                                  HEATING_ENGINEER_BOOKING_EXAMPLE.calendarMatches
                                    ? "border-chart-3/40 bg-chart-3/10 text-foreground"
                                    : "border-border bg-muted/40 text-muted-foreground",
                                )}
                              >
                                {HEATING_ENGINEER_BOOKING_EXAMPLE.calendarMatches ? (
                                  <Check className="size-3.5 text-chart-3" aria-hidden />
                                ) : (
                                  <X className="size-3.5" aria-hidden />
                                )}
                                {HEATING_ENGINEER_BOOKING_EXAMPLE.calendarMatches ? "Matches your diary" : "Does not match yet"}
                              </span>
                              <span className="text-muted-foreground text-xs leading-relaxed">
                                {HEATING_ENGINEER_BOOKING_EXAMPLE.calendarDetail}
                              </span>
                            </dd>
                          </div>
                        </dl>
                      )}
                      {rule.triggerType !== "watch-only" ? (
                        <Button
                          type="button"
                          variant="outline"
                          className="w-full sm:w-auto"
                          onClick={() =>
                            toast.success("Pick another engineer or time — flow is illustrative in this prototype.")
                          }
                        >
                          Change
                        </Button>
                      ) : null}
                    </CardContent>
                  </Card>
                );
              }

              if (rule.signal === "Humidity spike (48hrs)") {
                return (
                  <Card
                    key={rule.signal}
                    className="overflow-hidden rounded-2xl border border-foreground/[0.08] bg-card/95 shadow-sm ring-1 ring-foreground/[0.04] backdrop-blur-md md:rounded-3xl"
                  >
                    {header}
                    <CardContent className="space-y-4 pt-5">
                      {rule.triggerType === "watch-only" ? (
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          We are logging humidity without booking. You will hear from us if the spike continues.
                        </p>
                      ) : (
                        <dl className="space-y-3 text-sm">
                          <div>
                            <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">Assessment</dt>
                            <dd className="text-foreground mt-0.5 font-medium">{HUMIDITY_BOOKING_EXAMPLE.partner}</dd>
                            <dd className="text-muted-foreground mt-0.5 text-xs">{HUMIDITY_BOOKING_EXAMPLE.area}</dd>
                          </div>
                          <div>
                            <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">When</dt>
                            <dd className="text-foreground mt-0.5">{HUMIDITY_BOOKING_EXAMPLE.when}</dd>
                          </div>
                          <div>
                            <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">Your calendar</dt>
                            <dd className="mt-1 flex flex-col gap-1">
                              <span
                                className={cn(
                                  "inline-flex w-fit items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium",
                                  HUMIDITY_BOOKING_EXAMPLE.calendarMatches
                                    ? "border-chart-3/40 bg-chart-3/10 text-foreground"
                                    : "border-border bg-muted/40 text-muted-foreground",
                                )}
                              >
                                {HUMIDITY_BOOKING_EXAMPLE.calendarMatches ? (
                                  <Check className="size-3.5 text-chart-3" aria-hidden />
                                ) : (
                                  <X className="size-3.5" aria-hidden />
                                )}
                                {HUMIDITY_BOOKING_EXAMPLE.calendarMatches ? "Matches your diary" : "Not booked yet — no match"}
                              </span>
                              <span className="text-muted-foreground text-xs leading-relaxed">
                                {HUMIDITY_BOOKING_EXAMPLE.calendarDetail}
                              </span>
                            </dd>
                          </div>
                        </dl>
                      )}
                      {rule.triggerType !== "watch-only" ? (
                        <Button
                          type="button"
                          className="w-full sm:w-auto"
                          onClick={() => toast.success("Assessment request sent — illustrative only in this prototype.")}
                        >
                          Confirm slot
                        </Button>
                      ) : null}
                    </CardContent>
                  </Card>
                );
              }

              return (
                <Card
                  key={rule.signal}
                  className="overflow-hidden rounded-2xl border border-foreground/[0.08] bg-card/95 shadow-sm ring-1 ring-foreground/[0.04] backdrop-blur-md md:rounded-3xl"
                >
                  {header}
                </Card>
              );
            })}
          </div>
        </section>

        <Card className="overflow-hidden rounded-2xl border border-foreground/8 shadow-sm ring-1 ring-foreground/4 md:rounded-3xl">
          <CardHeader className="border-b border-border/60 bg-muted/15">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-1">
                <CardTitle className="font-heading text-lg">Sensors &amp; devices</CardTitle>
                <CardDescription>
                  Everything Unity listens to on your account, with live connection health. Add hardware anytime to widen
                  prevention coverage.
                </CardDescription>
              </div>
              <Button
                type="button"
                className="shrink-0 gap-2 sm:self-start"
                onClick={() =>
                  toast.message("Connect a device", {
                    description: "The partner device catalogue would open here — illustrative in this prototype.",
                  })
                }
              >
                <Plus className="size-4" aria-hidden />
                Connect a device
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-5 p-5 md:p-6">
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="text-muted-foreground">
                <span className="text-foreground font-semibold tabular-nums">{deviceStats.total}</span> connected
              </span>
              <span className="text-border hidden sm:inline" aria-hidden>
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2 shrink-0 rounded-full bg-chart-3" aria-hidden />
                <span className="text-muted-foreground">
                  <span className="text-foreground font-medium tabular-nums">{deviceStats.connected}</span> healthy
                </span>
              </span>
              {deviceStats.degraded > 0 ? (
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2 shrink-0 rounded-full bg-chart-4" aria-hidden />
                  <span className="text-muted-foreground">
                    <span className="text-foreground font-medium tabular-nums">{deviceStats.degraded}</span> degraded
                  </span>
                </span>
              ) : null}
              {deviceStats.offline > 0 ? (
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2 shrink-0 rounded-full bg-destructive" aria-hidden />
                  <span className="text-muted-foreground">
                    <span className="text-foreground font-medium tabular-nums">{deviceStats.offline}</span> offline
                  </span>
                </span>
              ) : null}
            </div>

            <div
              className="bg-muted/40 h-2 overflow-hidden rounded-full"
              role="img"
              aria-label={`Connection health: ${deviceStats.connected} healthy, ${deviceStats.degraded} degraded, ${deviceStats.offline} offline of ${deviceStats.total} devices`}
            >
              <div className="flex h-full w-full">
                {deviceStats.total > 0 ? (
                  <>
                    <div
                      className="h-full bg-chart-3 transition-all"
                      style={{ width: `${(deviceStats.connected / deviceStats.total) * 100}%` }}
                    />
                    <div
                      className="h-full bg-chart-4 transition-all"
                      style={{ width: `${(deviceStats.degraded / deviceStats.total) * 100}%` }}
                    />
                    <div
                      className="h-full bg-destructive transition-all"
                      style={{ width: `${(deviceStats.offline / deviceStats.total) * 100}%` }}
                    />
                  </>
                ) : null}
              </div>
            </div>

            <ul className="divide-border/60 divide-y rounded-xl border border-border/60">
              {homeIoTDevices.map((device) => {
                const DeviceIcon = iconForDeviceKind(device.kind);
                return (
                  <li
                    key={device.id}
                    className="flex flex-col gap-3 p-4 first:pt-3 sm:flex-row sm:items-start sm:gap-4"
                  >
                    <div className="flex min-w-0 flex-1 items-start gap-3">
                      <div
                        className={cn(
                          "flex size-10 shrink-0 items-center justify-center rounded-xl",
                          device.health === "offline"
                            ? "bg-muted text-muted-foreground"
                            : "bg-primary/10 text-primary",
                        )}
                      >
                        <DeviceIcon className="size-5" aria-hidden />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-foreground font-medium leading-snug">{device.name}</p>
                        <p className="text-muted-foreground mt-0.5 text-xs">{device.room}</p>
                        {device.healthHint ? (
                          <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed">{device.healthHint}</p>
                        ) : null}
                      </div>
                    </div>
                    <div className="flex w-full shrink-0 flex-col items-end gap-1.5 sm:mt-0.5 sm:w-[10.5rem]">
                      <span
                        className={cn(
                          "inline-flex w-fit items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold",
                          healthStyles(device.health),
                        )}
                      >
                        {healthLabel(device.health)}
                      </span>
                      <span className="text-muted-foreground max-w-full text-right text-xs tabular-nums">
                        {device.lastSeenLabel}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>

        <Card className="overflow-hidden rounded-2xl border border-foreground/[0.08] shadow-sm md:rounded-3xl">
          <CardHeader className="border-b border-border/60 bg-muted/15">
            <CardTitle className="font-heading text-lg">Unity home rules</CardTitle>
            <CardDescription>
              Choose what Unity can book automatically, what should stay on watch-only, and how each signal is handled.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8 p-5 md:p-6">
            {rules.map((rule, index) => (
              <div key={rule.signal}>
                {index > 0 ? <Separator className="mb-8" /> : null}
                <div className="grid gap-6 lg:grid-cols-[minmax(0,220px)_1fr]">
                  <div className="space-y-1">
                    <p className="font-heading text-foreground text-sm font-semibold">{rule.signal}</p>
                    <p className="text-muted-foreground text-xs leading-relaxed">{rule.sourceDevice}</p>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor={`home-handling-${index}`} className="text-xs font-medium uppercase tracking-wide">
                        Handling
                      </Label>
                      <select
                        id={`home-handling-${index}`}
                        className={cn(
                          "h-9 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm shadow-xs outline-none",
                          "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
                          "disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30",
                        )}
                        value={rule.triggerType}
                        onChange={(e) => {
                          const next = e.target.value as TriggerType;
                          if (isHomeHandling(next)) {
                            patchRule(rule.signal, { triggerType: next });
                          }
                        }}
                      >
                        {HANDLING_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <p className="text-muted-foreground text-xs leading-relaxed">
                        {HANDLING_OPTIONS.find((o) => o.value === rule.triggerType)?.description}
                      </p>
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor={`home-action-${index}`} className="text-xs font-medium uppercase tracking-wide">
                        Unity action
                      </Label>
                      <textarea
                        id={`home-action-${index}`}
                        rows={3}
                        className={cn(
                          "field-sizing-content min-h-[4.5rem] w-full resize-y rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm",
                          "outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
                          "disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30",
                        )}
                        value={rule.action}
                        onChange={(e) => patchRule(rule.signal, { action: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="flex flex-col gap-3 border-t border-border/60 pt-6 sm:flex-row sm:items-center sm:justify-end">
              <Button type="button" variant="outline" onClick={resetToDefaults}>
                Reset to defaults
              </Button>
              <Button type="button" onClick={savePreferences} disabled={!dirty}>
                Save preferences
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
