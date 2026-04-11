import { AppShell } from "@/components/layout/AppShell";
import { SectionCard } from "@/components/ui/SectionCard";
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
        <SectionCard title="Approved framing">
          <ul className="space-y-2 text-sm text-slate-700">
            <li>General insight plus benefit reveal. Never personal diagnosis.</li>
            <li>Maximum one nudge per quarter with rotating category order.</li>
            <li>Next category from rotation engine: {nextCategory}</li>
            <li>Suppression active for this sample state: {suppressed ? "Yes" : "No"}</li>
          </ul>
        </SectionCard>
      </div>
    </AppShell>
  );
}
