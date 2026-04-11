import { AppShell } from "@/components/layout/AppShell";
import { SectionCard } from "@/components/ui/SectionCard";
import { wellbeingCredits } from "@/lib/data/mock/fixtures";

export default function YoursToUsePage() {
  return (
    <AppShell
      title="Yours to Use"
      intro="Benefits are shown as already yours, with no expiry pressure and no diagnostic messaging."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {wellbeingCredits.map((credit) => (
          <SectionCard key={credit.category} title={credit.label} subtitle={credit.detail}>
            <p className="text-sm text-slate-700">
              {credit.remaining} of {credit.total} sessions remaining.
            </p>
          </SectionCard>
        ))}
      </div>
    </AppShell>
  );
}
