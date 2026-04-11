import { AppShell } from "@/components/layout/AppShell";
import { SpecTable } from "@/components/ui/SpecTable";
import { carSignalRules } from "@/lib/data/mock/fixtures";

export default function MyCarPage() {
  return (
    <AppShell
      title="My Car"
      intro="Car prevention and intervention support. Accident response prioritizes safety-first outreach."
    >
      <SpecTable
        headers={["Signal", "Source", "Unity action", "Trigger", "Customer experience"]}
        rows={carSignalRules.map((rule) => [rule.signal, rule.source, rule.action, rule.triggerType, rule.experience])}
      />
    </AppShell>
  );
}
