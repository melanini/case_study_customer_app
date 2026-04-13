"use client";

import { startTransition, useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  CalendarClock,
  Check,
  MessageSquareText,
  PhoneForwarded,
  Sparkles,
  X,
} from "lucide-react";
import { toast } from "sonner";

import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { carSignalRules } from "@/lib/data/mock/fixtures";
import type { CarSignalRule, TriggerType } from "@/lib/domain/types";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "unity-my-car-rules-v1";

const HANDLING_OPTIONS: { value: TriggerType; label: string; description: string }[] = [
  { value: "auto-book", label: "Book automatically", description: "Unity books partners and aligns with your diary." },
  { value: "immediate-call", label: "Emergency call", description: "Unity calls you right away (e.g. after a severe impact)." },
  { value: "offered", label: "Ask me first", description: "Unity suggests a next step and waits for your approval." },
];

function mergeWithDefaults(saved: unknown): CarSignalRule[] {
  if (!Array.isArray(saved)) {
    return carSignalRules.map((r) => ({ ...r }));
  }
  return carSignalRules.map((base) => {
    const row = saved.find(
      (item): item is Partial<CarSignalRule> =>
        typeof item === "object" && item !== null && "signal" in item && (item as CarSignalRule).signal === base.signal,
    );
    if (!row) {
      return { ...base };
    }
    return {
      ...base,
      action: typeof row.action === "string" ? row.action : base.action,
      triggerType: isCarHandling(row.triggerType) ? row.triggerType : base.triggerType,
      experience: typeof row.experience === "string" ? row.experience : base.experience,
    };
  });
}

function isCarHandling(value: unknown): value is TriggerType {
  return value === "auto-book" || value === "immediate-call" || value === "offered";
}

function triggerBadgeVariant(trigger: TriggerType): "default" | "destructive" | "outline" | "secondary" {
  if (trigger === "immediate-call") {
    return "destructive";
  }
  if (trigger === "auto-book") {
    return "default";
  }
  if (trigger === "offered") {
    return "secondary";
  }
  return "outline";
}

function triggerBadgeLabel(trigger: TriggerType): string {
  switch (trigger) {
    case "auto-book":
      return "Books for you";
    case "immediate-call":
      return "Emergency";
    case "offered":
      return "Needs approval";
    default:
      return trigger.replace(/-/g, " ");
  }
}

function cardIconForSignal(signal: string) {
  if (signal.toLowerCase().includes("accident")) {
    return AlertTriangle;
  }
  if (signal.toLowerCase().includes("service")) {
    return CalendarClock;
  }
  return MessageSquareText;
}

/** Proactive cards: service first, tyre second, accident last. */
function proactiveDisplayOrder(a: CarSignalRule, b: CarSignalRule): number {
  const rank = (s: string) => {
    if (s === "Service due") {
      return 0;
    }
    if (s === "Tyre pressure low") {
      return 1;
    }
    if (s === "Accident detected") {
      return 2;
    }
    return 9;
  };
  return rank(a.signal) - rank(b.signal);
}

const SERVICE_BOOKING_EXAMPLE = {
  garage: "Garage X · Unity-approved",
  address: "12 Industriestrasse, Zürich",
  when: "Saturday 12 Apr · 10:00–12:00",
  calendarMatches: true,
  calendarDetail: "Matches a free block in your diary after your morning commitment.",
} as const;

const TYRE_BOOKING_EXAMPLE = {
  centre: "Partner Tyre Centre · Nordstrasse",
  area: "Oerlikon, 10 minutes from home",
  suggestedWhen: "Wed 16 Apr · 14:30 or Thu 17 Apr · 09:00",
  calendarMatches: false,
  calendarDetail: "No automatic hold yet — we’ll check your calendar when you tap Book.",
} as const;

const ACCIDENT_EXAMPLE = {
  severitySummary:
    "Moderate front-offset impact (driver side). Airbags did not deploy. Vehicle movement stopped; no rollover detected.",
  severityBand: "Moderate",
  emergencyCallPlaced: true,
  emergencyCallSeconds: 78,
} as const;

export default function MyCarPage() {
  const [rules, setRules] = useState<CarSignalRule[]>(() => carSignalRules.map((r) => ({ ...r })));
  const [dirty, setDirty] = useState(false);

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

  const patchRule = useCallback((signal: string, patch: Partial<CarSignalRule>) => {
    setDirty(true);
    setRules((prev) => prev.map((row) => (row.signal === signal ? { ...row, ...patch } : row)));
  }, []);

  function savePreferences() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(rules));
      setDirty(false);
      toast.success("Car preferences saved.");
    } catch {
      toast.error("Could not save preferences.");
    }
  }

  function resetToDefaults() {
    setRules(carSignalRules.map((r) => ({ ...r })));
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
      title="My Car"
      intro="Car prevention and intervention support. Accident response prioritizes safety-first outreach."
    >
      <div className="grid gap-6">
        <section className="space-y-4">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-heading text-foreground text-xl font-semibold tracking-tight">Proactive actions</h2>
              <p className="text-muted-foreground max-w-2xl text-sm leading-relaxed">
                Proactive actions to help you avoid accidents and keep your car in good condition.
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
                        <span className="text-muted-foreground text-xs">{rule.source}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
              );

              if (rule.signal === "Service due") {
                return (
                  <Card
                    key={rule.signal}
                    className="overflow-hidden rounded-2xl border border-foreground/[0.08] bg-card/95 shadow-sm ring-1 ring-foreground/[0.04] backdrop-blur-md md:rounded-3xl"
                  >
                    {header}
                    <CardContent className="space-y-4 pt-5">
                      <dl className="space-y-3 text-sm">
                        <div>
                          <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">Booked at</dt>
                          <dd className="text-foreground mt-0.5 font-medium">{SERVICE_BOOKING_EXAMPLE.garage}</dd>
                          <dd className="text-muted-foreground mt-0.5 text-xs">{SERVICE_BOOKING_EXAMPLE.address}</dd>
                        </div>
                        <div>
                          <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">When</dt>
                          <dd className="text-foreground mt-0.5">{SERVICE_BOOKING_EXAMPLE.when}</dd>
                        </div>
                        <div>
                          <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">Your calendar</dt>
                          <dd className="mt-1 flex flex-col gap-1">
                            <span
                              className={cn(
                                "inline-flex w-fit items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium",
                                SERVICE_BOOKING_EXAMPLE.calendarMatches
                                  ? "border-chart-3/40 bg-chart-3/10 text-foreground"
                                  : "border-border bg-muted/40 text-muted-foreground",
                              )}
                            >
                              {SERVICE_BOOKING_EXAMPLE.calendarMatches ? (
                                <Check className="size-3.5 text-chart-3" aria-hidden />
                              ) : (
                                <X className="size-3.5" aria-hidden />
                              )}
                              {SERVICE_BOOKING_EXAMPLE.calendarMatches ? "Matches your diary" : "Does not match yet"}
                            </span>
                            <span className="text-muted-foreground text-xs leading-relaxed">
                              {SERVICE_BOOKING_EXAMPLE.calendarDetail}
                            </span>
                          </dd>
                        </div>
                      </dl>
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full sm:w-auto"
                        onClick={() => toast.success("Pick another garage or time — flow is illustrative in this prototype.")}
                      >
                        Change
                      </Button>
                    </CardContent>
                  </Card>
                );
              }

              if (rule.signal === "Tyre pressure low") {
                return (
                  <Card
                    key={rule.signal}
                    className="overflow-hidden rounded-2xl border border-foreground/[0.08] bg-card/95 shadow-sm ring-1 ring-foreground/[0.04] backdrop-blur-md md:rounded-3xl"
                  >
                    {header}
                    <CardContent className="space-y-4 pt-5">
                      <dl className="space-y-3 text-sm">
                        <div>
                          <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">Suggested centre</dt>
                          <dd className="text-foreground mt-0.5 font-medium">{TYRE_BOOKING_EXAMPLE.centre}</dd>
                          <dd className="text-muted-foreground mt-0.5 text-xs">{TYRE_BOOKING_EXAMPLE.area}</dd>
                        </div>
                        <div>
                          <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">When</dt>
                          <dd className="text-foreground mt-0.5">{TYRE_BOOKING_EXAMPLE.suggestedWhen}</dd>
                        </div>
                        <div>
                          <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">Your calendar</dt>
                          <dd className="mt-1 flex flex-col gap-1">
                            <span
                              className={cn(
                                "inline-flex w-fit items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium",
                                TYRE_BOOKING_EXAMPLE.calendarMatches
                                  ? "border-chart-3/40 bg-chart-3/10 text-foreground"
                                  : "border-border bg-muted/40 text-muted-foreground",
                              )}
                            >
                              {TYRE_BOOKING_EXAMPLE.calendarMatches ? (
                                <Check className="size-3.5 text-chart-3" aria-hidden />
                              ) : (
                                <X className="size-3.5" aria-hidden />
                              )}
                              {TYRE_BOOKING_EXAMPLE.calendarMatches ? "Matches your diary" : "Not booked yet — no match"}
                            </span>
                            <span className="text-muted-foreground text-xs leading-relaxed">
                              {TYRE_BOOKING_EXAMPLE.calendarDetail}
                            </span>
                          </dd>
                        </div>
                      </dl>
                      <Button
                        type="button"
                        className="w-full sm:w-auto"
                        onClick={() => toast.success("Booking request sent — illustrative only in this prototype.")}
                      >
                        Book
                      </Button>
                    </CardContent>
                  </Card>
                );
              }

              if (rule.signal === "Accident detected") {
                return (
                  <Card
                    key={rule.signal}
                    className="overflow-hidden rounded-2xl border border-foreground/[0.08] bg-card/95 shadow-sm ring-1 ring-foreground/[0.04] backdrop-blur-md md:rounded-3xl"
                  >
                    {header}
                    <CardContent className="space-y-4 pt-5">
                      <div className="space-y-2">
                        <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">Severity</p>
                        <p className="inline-flex w-fit rounded-full border border-destructive/30 bg-destructive/10 px-2.5 py-0.5 text-xs font-semibold text-destructive">
                          {ACCIDENT_EXAMPLE.severityBand}
                        </p>
                        <p className="text-foreground text-sm leading-relaxed">{ACCIDENT_EXAMPLE.severitySummary}</p>
                      </div>
                      <div className="bg-muted/30 border-border/60 space-y-2 rounded-xl border p-3">
                        <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">Emergency call</p>
                        <div className="flex items-start gap-2">
                          <PhoneForwarded className="text-primary mt-0.5 size-4 shrink-0" aria-hidden />
                          <div className="text-sm">
                            {ACCIDENT_EXAMPLE.emergencyCallPlaced ? (
                              <>
                                <p className="text-foreground font-medium">Unity called you</p>
                                <p className="text-muted-foreground mt-0.5 text-xs leading-relaxed">
                                  Outbound emergency line placed{" "}
                                  <span className="text-foreground font-medium tabular-nums">
                                    {ACCIDENT_EXAMPLE.emergencyCallSeconds}s
                                  </span>{" "}
                                  after the impact signal.
                                </p>
                              </>
                            ) : (
                              <p className="text-muted-foreground">No emergency call logged for this prototype example.</p>
                            )}
                          </div>
                        </div>
                      </div>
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
                  <CardContent className="pt-5">
                    <p className="text-foreground text-sm leading-relaxed italic">&ldquo;{rule.experience}&rdquo;</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <Card className="overflow-hidden rounded-2xl border border-foreground/[0.08] shadow-sm md:rounded-3xl">
          <CardHeader className="border-b border-border/60 bg-muted/15">
            <CardTitle className="font-heading text-lg">Unity agent rules</CardTitle>
            <CardDescription>
              Choose what Unity can book automatically, when we may call you in an emergency, and what should wait for
              your approval.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8 p-5 md:p-6">
            {rules.map((rule, index) => (
              <div key={rule.signal}>
                {index > 0 ? <Separator className="mb-8" /> : null}
                <div className="grid gap-6 lg:grid-cols-[minmax(0,220px)_1fr]">
                  <div className="space-y-1">
                    <p className="font-heading text-foreground text-sm font-semibold">{rule.signal}</p>
                    <p className="text-muted-foreground text-xs leading-relaxed">{rule.source}</p>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor={`handling-${index}`} className="text-xs font-medium uppercase tracking-wide">
                        Handling
                      </Label>
                      <select
                        id={`handling-${index}`}
                        className={cn(
                          "h-9 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm shadow-xs outline-none",
                          "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
                          "disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30",
                        )}
                        value={rule.triggerType}
                        onChange={(e) => {
                          const next = e.target.value as TriggerType;
                          if (isCarHandling(next)) {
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
                    <div className="space-y-2 sm:col-span-2 lg:col-span-1">
                      <Label htmlFor={`action-${index}`} className="text-xs font-medium uppercase tracking-wide">
                        Unity action
                      </Label>
                      <textarea
                        id={`action-${index}`}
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
