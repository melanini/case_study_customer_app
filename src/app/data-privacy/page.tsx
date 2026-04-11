import { AppShell } from "@/components/layout/AppShell";
import { SectionCard } from "@/components/ui/SectionCard";
import { SpecTable } from "@/components/ui/SpecTable";
import { dataControls } from "@/lib/data/mock/fixtures";
import { assertPolicyNeverPricingDataStatement } from "@/lib/domain/rules";

const criticalLine = "Pricing decisions - Never. Your behavioral data is never used to change your premium.";

export default function DataPrivacyPage() {
  return (
    <AppShell
      title="Data and Privacy Centre"
      intro="Findable privacy controls with immediate actions and explicit commitments."
    >
      <div className="grid gap-4">
        <SectionCard title="Critical commitment">
          <p className="rounded-lg bg-slate-900 px-4 py-3 text-sm text-amber-100">{criticalLine}</p>
          <p className="mt-2 text-xs text-slate-600">
            Rule check: {assertPolicyNeverPricingDataStatement(criticalLine) ? "Passed" : "Failed"}
          </p>
        </SectionCard>

        <SectionCard title="Immediate customer controls">
          <SpecTable
            headers={["Control", "Description", "Immediate"]}
            rows={dataControls.map((control) => [control.title, control.description, control.immediate ? "Yes" : "No"])}
          />
        </SectionCard>
      </div>
    </AppShell>
  );
}
