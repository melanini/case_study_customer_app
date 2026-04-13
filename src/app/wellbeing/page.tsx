import { AppShell } from "@/components/layout/AppShell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionCard } from "@/components/ui/SectionCard";
import { MiniBars, Sparkline } from "@/components/visuals/mini-charts";
import { nextNudgeCategory, nudgeSuppressed } from "@/lib/domain/rules";

export default function WellbeingPage() {
  const nextCategory = nextNudgeCategory("massage");
  const suppressed = nudgeSuppressed({
    hasActiveClaim: false,
    postAccidentWindow: false,
    hardshipFlag: false,
  });

  return (
    <AppShell
      title="Wellbeing Nudge System"
      intro="Population-level framing and strict guardrails prevent overreach."
    >
      <div className="grid gap-4">
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="rounded-2xl border border-foreground/[0.08] bg-card/95 shadow-sm ring-1 ring-foreground/[0.04] backdrop-blur-md md:rounded-3xl">
            <CardHeader className="border-b border-border/50 bg-muted/10">
              <CardTitle className="font-heading text-base">Cadence (illustrative)</CardTitle>
              <CardDescription>Quarterly cap shown as relative volume, not a personal target.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 pt-5">
              <MiniBars
                items={[
                  { label: "Q1", value: 1, color: "var(--chart-4)" },
                  { label: "Q2", value: 1, color: "var(--chart-3)" },
                  { label: "Q3", value: 1, color: "var(--chart-2)" },
                  { label: "Q4", value: 1, color: "var(--chart-1)" },
                ]}
              />
              <Sparkline values={[0.2, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6]} width={140} height={32} stroke="var(--chart-1)" />
            </CardContent>
          </Card>

          <Card className="rounded-2xl border border-foreground/[0.08] bg-primary text-primary-foreground shadow-lg shadow-primary/20 ring-1 ring-primary/25 md:rounded-3xl">
            <CardHeader className="border-b border-primary-foreground/15">
              <CardTitle className="font-heading text-base text-primary-foreground">Rotation snapshot</CardTitle>
              <CardDescription className="text-primary-foreground/85">
                Next category from engine: <span className="font-semibold text-chart-1">{nextCategory}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-5 text-sm leading-relaxed text-primary-foreground/90">
              <p>Suppression for this sample state: {suppressed ? "Yes — no outbound wellbeing nudge." : "No — normal rules apply."}</p>
            </CardContent>
          </Card>
        </div>

        <SectionCard title="Approved framing">
          <ul className="space-y-2 text-sm text-foreground/90">
            <li>General insight plus benefit reveal. Never personal diagnosis.</li>
            <li>Maximum one nudge per quarter with rotating category order.</li>
          </ul>
        </SectionCard>
      </div>
    </AppShell>
  );
}
