import { AppShell } from "@/components/layout/AppShell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MiniBars, Sparkline } from "@/components/visuals/mini-charts";

const metrics = [
  {
    label: "Onboarding completion",
    value: "72%+",
    blurb: "Clear first-run path with measurable completion.",
    trend: [58, 60, 63, 66, 69, 71, 74],
    bars: [
      { label: "Q1", value: 68, color: "var(--chart-4)" },
      { label: "Q2", value: 72, color: "var(--chart-3)" },
      { label: "Q3", value: 76, color: "var(--chart-1)" },
      { label: "Q4", value: 78, color: "var(--chart-2)" },
    ],
  },
  {
    label: "Time to first intervention",
    value: "<14d",
    blurb: "Speed from subscribe to first helpful action.",
    trend: [18, 16, 15, 14, 13, 12.5, 12],
    bars: [
      { label: "W1", value: 22, color: "var(--chart-2)" },
      { label: "W2", value: 18, color: "var(--chart-3)" },
      { label: "W3", value: 15, color: "var(--chart-4)" },
      { label: "W4", value: 12, color: "var(--chart-1)" },
    ],
  },
  {
    label: "Intervention satisfaction",
    value: "4.6+",
    blurb: "Post-touch CSAT from real conversations.",
    trend: [4.2, 4.3, 4.35, 4.4, 4.45, 4.55, 4.62],
    bars: [
      { label: "A", value: 4.2, color: "var(--chart-3)" },
      { label: "B", value: 4.35, color: "var(--chart-4)" },
      { label: "C", value: 4.5, color: "var(--chart-1)" },
      { label: "D", value: 4.62, color: "var(--chart-2)" },
    ],
  },
  {
    label: "Monthly active users",
    value: ">55%",
    blurb: "Healthy repeat engagement without nagging.",
    trend: [44, 46, 49, 51, 53, 54, 56],
    bars: [
      { label: "M1", value: 48, color: "var(--chart-4)" },
      { label: "M2", value: 51, color: "var(--chart-3)" },
      { label: "M3", value: 54, color: "var(--chart-1)" },
      { label: "M4", value: 57, color: "var(--chart-2)" },
    ],
  },
  {
    label: "Exchange opt-in",
    value: ">40%",
    blurb: "Transparent value exchange, always revocable.",
    trend: [28, 30, 33, 35, 37, 39, 42],
    bars: [
      { label: "T1", value: 32, color: "var(--chart-2)" },
      { label: "T2", value: 36, color: "var(--chart-3)" },
      { label: "T3", value: 40, color: "var(--chart-4)" },
      { label: "T4", value: 43, color: "var(--chart-1)" },
    ],
  },
  {
    label: "NPS",
    value: ">62",
    blurb: "Advocacy after living with the product.",
    trend: [52, 54, 56, 58, 59, 61, 64],
    bars: [
      { label: "S1", value: 54, color: "var(--chart-3)" },
      { label: "S2", value: 58, color: "var(--chart-4)" },
      { label: "S3", value: 61, color: "var(--chart-1)" },
      { label: "S4", value: 64, color: "var(--chart-2)" },
    ],
  },
];

export default function MetricsPage() {
  return (
    <AppShell
      title="Success Metrics"
      intro="North star: subscribers experiencing intervention and renewing the next year."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {metrics.map((metric) => (
          <Card
            key={metric.label}
            className="rounded-2xl border border-foreground/[0.08] bg-card/95 shadow-sm ring-1 ring-foreground/[0.04] backdrop-blur-md md:rounded-3xl"
          >
            <CardHeader className="border-b border-border/50 bg-muted/10 pb-4">
              <div className="flex items-baseline justify-between gap-2">
                <CardTitle className="font-heading text-2xl font-semibold tabular-nums tracking-tight">{metric.value}</CardTitle>
                <Sparkline values={metric.trend} width={100} height={32} stroke="var(--chart-1)" className="opacity-90" />
              </div>
              <CardDescription className="text-foreground text-sm font-medium leading-snug">{metric.label}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-5">
              <p className="text-muted-foreground text-sm leading-relaxed">{metric.blurb}</p>
              <MiniBars items={metric.bars} />
            </CardContent>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
