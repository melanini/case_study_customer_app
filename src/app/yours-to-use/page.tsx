"use client";

import { useState } from "react";
import { toast } from "sonner";

import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { SectionCard } from "@/components/ui/SectionCard";
import { DonutChart } from "@/components/visuals/mini-charts";
import {
  lookupPolicyCoverage,
  type CoverageLookupResult,
} from "@/lib/coverage/lookupPolicyCoverage";
import { policySummaries, wellbeingPartnerSuggestions } from "@/lib/data/mock/fixtures";
import type { WellbeingCredit } from "@/lib/domain/types";
import { useAppState } from "@/lib/providers/app-state";
import { cn } from "@/lib/utils";

const ACCENTS = ["var(--chart-1)", "var(--chart-3)", "var(--chart-4)"] as const;

const formatChf = new Intl.NumberFormat("de-CH", {
  style: "currency",
  currency: "CHF",
  maximumFractionDigits: 0,
});

export default function YoursToUsePage() {
  const { credits, updateCredits } = useAppState();
  const [benefitsOpen, setBenefitsOpen] = useState(false);
  const [draftCredits, setDraftCredits] = useState<WellbeingCredit[]>([]);
  const [coverageQuery, setCoverageQuery] = useState("");
  const [coverageResult, setCoverageResult] = useState<CoverageLookupResult | null>(null);

  function openBenefitsSheet() {
    setDraftCredits(credits.map((c) => ({ ...c })));
    setBenefitsOpen(true);
  }

  function patchDraft(category: WellbeingCredit["category"], patch: Partial<WellbeingCredit>) {
    setDraftCredits((rows) => rows.map((row) => (row.category === category ? { ...row, ...patch } : row)));
  }

  async function saveBenefits() {
    if (draftCredits.length === 0) {
      return;
    }
    for (const row of draftCredits) {
      if (row.remaining > row.total) {
        toast.error("Sessions left cannot exceed the total for each benefit.");
        return;
      }
    }
    try {
      await updateCredits(draftCredits);
      toast.success("Your benefits are updated.");
      setBenefitsOpen(false);
    } catch {
      toast.error("Could not save changes. Try again.");
    }
  }

  function runCoverageCheck() {
    setCoverageResult(lookupPolicyCoverage(coverageQuery, policySummaries, credits));
  }

  function requestAddonQuote() {
    toast.success("Request received. We will email an indicative quote within one business day.");
  }

  return (
    <AppShell title="Yours to Use" intro="Overview of your benefits and credits">
      <div className="space-y-10">
        <section className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1">
              <h2 className="font-heading text-foreground text-2xl font-semibold tracking-tight">Your Benefits</h2>
              <p className="text-muted-foreground max-w-xl text-sm leading-relaxed">
                Session credits included with your plan 
              </p>
            </div>
            <Button type="button" variant="outline" className="shrink-0" onClick={openBenefitsSheet}>
              Edit benefits
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {credits.map((credit, index) => {
              const used = credit.total - credit.remaining;
              const accent = ACCENTS[index % ACCENTS.length]!;
              const partner = wellbeingPartnerSuggestions[credit.category];
              return (
                <Card
                  key={credit.category}
                  className={cn(
                    "overflow-hidden rounded-2xl border border-foreground/[0.08] bg-card/95 shadow-sm ring-1 ring-foreground/[0.04] backdrop-blur-md md:rounded-3xl",
                  )}
                >
                  <CardHeader className="border-b border-border/50 bg-muted/15 pb-4">
                    <div className="flex items-start gap-4">
                      <DonutChart
                        size={88}
                        stroke={9}
                        segments={[
                          { value: credit.remaining, color: accent, label: "Remaining" },
                          { value: Math.max(0, used), color: "var(--chart-5)", label: "Planned or used" },
                        ]}
                        center={
                          <span className="text-foreground text-sm font-semibold tabular-nums">
                            {credit.remaining}
                            <span className="text-muted-foreground font-normal">/{credit.total}</span>
                          </span>
                        }
                      />
                      <div className="min-w-0 flex-1 space-y-1">
                        <CardTitle className="font-heading text-lg leading-snug">{credit.label}</CardTitle>
                        <CardDescription className="text-sm leading-relaxed">{credit.detail}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4 pt-5">
                    <div className="flex items-center justify-between gap-3 rounded-xl bg-muted/25 px-3 py-2.5 ring-1 ring-foreground/[0.04]">
                      <span className="text-muted-foreground text-xs font-medium uppercase tracking-wide">
                        Sessions left
                      </span>
                      <span className="text-foreground text-sm font-semibold tabular-nums">
                        {credit.remaining} of {credit.total}
                      </span>
                    </div>
                    <div className="space-y-3 rounded-xl border border-border/60 bg-muted/10 p-3.5">
                      <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wide">
                        {partner.roleLabel}
                      </p>
                      <p className="font-heading text-foreground text-sm font-semibold leading-snug">{partner.name}</p>
                      <p className="text-muted-foreground text-xs leading-relaxed">{partner.credential}</p>
                      <p className="text-muted-foreground text-xs">{partner.locality}</p>
                      <div className="border-border/50 flex flex-wrap items-end justify-between gap-2 border-t pt-3 sm:items-center">
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <span className="text-muted-foreground text-xs font-semibold uppercase tracking-wide">
                            Next slot to book
                          </span>
                          <span className="font-heading text-foreground text-sm font-semibold tabular-nums tracking-tight">
                            {partner.nextSlotLabel}
                          </span>
                        </div>
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          className="bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground shrink-0 border border-border shadow-none"
                          onClick={() =>
                            toast.success(`Booking request sent for ${partner.nextSlotLabel}.`)
                          }
                        >
                          Book
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <SectionCard
          title="Check or request cover"
          subtitle="See whether something is already included, or what an add-on might cost in this prototype."
        >
          <div className="space-y-6">
            <form
              className="flex flex-col gap-3 sm:flex-row sm:items-end"
              onSubmit={(e) => {
                e.preventDefault();
                runCoverageCheck();
              }}
            >
              <div className="min-w-0 flex-1 space-y-2">
                <Label htmlFor="coverage-search">What do you want to check?</Label>
                <Input
                  id="coverage-search"
                  name="coverage-search"
                  placeholder="e.g. windscreen, boiler, physiotherapy…"
                  value={coverageQuery}
                  onChange={(e) => setCoverageQuery(e.target.value)}
                  autoComplete="off"
                />
              </div>
              <Button type="submit" className="shrink-0 sm:min-w-[7.5rem]">
                Check cover
              </Button>
            </form>

            {coverageResult ? (
              <div
                className={cn(
                  "space-y-4 rounded-2xl border px-4 py-5 ring-1 ring-foreground/[0.04]",
                  coverageResult.status === "covered"
                    ? "border-emerald-500/25 bg-emerald-500/[0.06]"
                    : "border-amber-500/25 bg-amber-500/[0.06]",
                )}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={coverageResult.status === "covered" ? "secondary" : "outline"}>
                    {coverageResult.status === "covered" ? "Covered" : "Not included"}
                  </Badge>
                  <span className="text-muted-foreground text-xs font-medium uppercase tracking-wide">
                    {coverageResult.status === "covered" ? coverageResult.under : "Add-on"}
                  </span>
                </div>
                <div className="space-y-2">
                  <p className="font-heading text-foreground text-lg font-semibold leading-snug">{coverageResult.title}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{coverageResult.description}</p>
                </div>
                {coverageResult.status === "not-covered" ? (
                  <div className="border-border/60 space-y-3 border-t pt-4">
                    <p className="text-foreground text-sm">
                      <span className="font-medium">Illustrative add-on from </span>
                      <span className="font-heading text-foreground font-semibold tabular-nums">
                        {formatChf.format(coverageResult.indicativeAddonChfPerMonth)}
                      </span>
                      <span className="text-muted-foreground"> / month</span>
                    </p>
                    <p className="text-muted-foreground text-xs leading-relaxed">{coverageResult.requestNote}</p>
                    <Button type="button" onClick={requestAddonQuote}>
                      Request a quote
                    </Button>
                  </div>
                ) : null}
              </div>
            ) : (
              <p className="text-muted-foreground text-sm">
                Results appear here after you run a check. Try words that appear on your policy such as{" "}
                <span className="text-foreground">locks</span>, <span className="text-foreground">recovery</span>, or{" "}
                <span className="text-foreground">massage</span>.
              </p>
            )}
          </div>
        </SectionCard>
      </div>

      <Sheet open={benefitsOpen} onOpenChange={setBenefitsOpen}>
        <SheetContent side="right" className="w-full gap-0 p-0 sm:max-w-md">
          <SheetHeader className="border-border/60 border-b p-4">
            <SheetTitle>Edit benefits</SheetTitle>
            <SheetDescription>
              Update session totals and descriptions. Categories stay fixed in this demo.
            </SheetDescription>
          </SheetHeader>
          <div className="flex max-h-[calc(100vh-12rem)] flex-col gap-6 overflow-y-auto p-4">
            {draftCredits.map((row) => (
              <div key={row.category} className="space-y-4 rounded-xl border border-border/60 bg-muted/10 p-4">
                <p className="text-muted-foreground text-xs font-medium uppercase tracking-wide">{row.category}</p>
                <div className="space-y-2">
                  <Label htmlFor={`label-${row.category}`}>Title</Label>
                  <Input
                    id={`label-${row.category}`}
                    value={row.label}
                    onChange={(e) => patchDraft(row.category, { label: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`detail-${row.category}`}>Description</Label>
                  <Input
                    id={`detail-${row.category}`}
                    value={row.detail}
                    onChange={(e) => patchDraft(row.category, { detail: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor={`total-${row.category}`}>Total sessions</Label>
                    <Input
                      id={`total-${row.category}`}
                      type="number"
                      min={1}
                      max={99}
                      value={row.total}
                      onChange={(e) => patchDraft(row.category, { total: Number(e.target.value) })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor={`rem-${row.category}`}>Sessions left</Label>
                    <Input
                      id={`rem-${row.category}`}
                      type="number"
                      min={0}
                      max={99}
                      value={row.remaining}
                      onChange={(e) => patchDraft(row.category, { remaining: Number(e.target.value) })}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <SheetFooter className="border-border/60 gap-2 border-t p-4 sm:flex-row">
            <Button type="button" variant="outline" className="w-full sm:w-auto" onClick={() => setBenefitsOpen(false)}>
              Cancel
            </Button>
            <Button type="button" className="w-full sm:w-auto" onClick={() => void saveBenefits()}>
              Save changes
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </AppShell>
  );
}
