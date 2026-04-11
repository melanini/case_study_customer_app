import { AppShell } from "@/components/layout/AppShell";
import { SectionCard } from "@/components/ui/SectionCard";

export default function RoadmapPage() {
  return (
    <AppShell title="Build Roadmap" intro="Three phases over 18 months, each delivering standalone value.">
      <div className="grid gap-4">
        <SectionCard title="Phase 1 (Months 1-6): Foundation">
          <p className="text-sm text-slate-700">
            Core screens, onboarding, interventions, trades network, and pilot with 500 subscribers.
          </p>
        </SectionCard>
        <SectionCard title="Phase 2 (Months 7-12): Intelligence">
          <p className="text-sm text-slate-700">
            Wellbeing nudge system, Exchange, open banking scheduling signals, and full launch.
          </p>
        </SectionCard>
        <SectionCard title="Phase 3 (Months 13-18): Scale">
          <p className="text-sm text-slate-700">
            B2B intelligence API, advisor layer, SME extension, and geographic expansion.
          </p>
        </SectionCard>
      </div>
    </AppShell>
  );
}
