import { AppShell } from "@/components/layout/AppShell";
import { SectionCard } from "@/components/ui/SectionCard";

const metrics = [
  { label: "Onboarding completion", value: ">72%" },
  { label: "Time to first intervention", value: "<14d" },
  { label: "Intervention satisfaction", value: "4.6+" },
  { label: "Monthly active users", value: ">55%" },
  { label: "Exchange opt-in", value: ">40%" },
  { label: "NPS", value: ">62" },
];

export default function MetricsPage() {
  return (
    <AppShell
      title="Success Metrics"
      intro="North star: subscribers experiencing intervention and renewing the next year."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {metrics.map((metric) => (
          <SectionCard key={metric.label} title={metric.value}>
            <p className="text-sm text-slate-700">{metric.label}</p>
          </SectionCard>
        ))}
      </div>
    </AppShell>
  );
}
