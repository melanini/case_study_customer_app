import Link from "next/link";
import { notFound } from "next/navigation";

import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/button";
import { SectionCard } from "@/components/ui/SectionCard";
import { activeSituations } from "@/lib/data/mock/fixtures";

export default async function SituationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const situation = activeSituations.find((item) => item.id === id);

  if (!situation) {
    notFound();
  }

  return (
    <AppShell
      title="Situation detail"
      intro="Every intervention should answer what happened, what Unity did, who is coming, and what it means financially."
    >
      <div className="grid gap-6">
        <SectionCard title={situation.title} subtitle={`Spotted ${situation.detectedAt}`}>
          <p className="text-muted-foreground text-sm leading-relaxed">{situation.whatHappened}</p>
        </SectionCard>

        <SectionCard title="What we've done">
          <ul className="text-muted-foreground space-y-2 text-sm">
            {situation.actionsTaken.map((action) => (
              <li key={action} className="flex gap-2">
                <span className="text-chart-1 font-medium">✓</span>
                {action}
              </li>
            ))}
          </ul>
        </SectionCard>

        {situation.slotNudge ? (
          <SectionCard title="Suggested visit" subtitle="Proposed window — different from the first hold we tried">
            <p className="text-foreground text-sm font-semibold">{situation.slotNudge.suggestedWindow}</p>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{situation.slotNudge.calendarNote}</p>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{situation.slotNudge.contextLine}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button type="button">{situation.slotNudge.ctaLabel}</Button>
              <Button variant="outline" type="button">
                Pick another time
              </Button>
            </div>
          </SectionCard>
        ) : null}

        <SectionCard title="Engineer details">
          <p className="text-muted-foreground text-sm leading-relaxed">
            {situation.engineer.name} · {situation.engineer.rating} stars · Unity vetted since{" "}
            {situation.engineer.vettedSince} · {situation.engineer.completedJobs} completed jobs.
          </p>
          <p className="text-foreground mt-3 text-sm font-medium">{situation.financialClarity}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="outline" type="button">
              Change time
            </Button>
            <Button variant="outline" type="button">
              Cancel
            </Button>
            <Button render={<Link href="/home" />}>Back to overview</Button>
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}
