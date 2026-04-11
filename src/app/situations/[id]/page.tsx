import Link from "next/link";
import { notFound } from "next/navigation";

import { AppShell } from "@/components/layout/AppShell";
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
      <div className="grid gap-4">
        <SectionCard title={situation.title} subtitle={`Spotted ${situation.detectedAt}`}>
          <p className="text-sm text-slate-700">{situation.whatHappened}</p>
        </SectionCard>

        <SectionCard title="What we've done">
          <ul className="space-y-2 text-sm text-slate-700">
            {situation.actionsTaken.map((action) => (
              <li key={action}>✓ {action}</li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard title="Engineer details">
          <p className="text-sm text-slate-700">
            {situation.engineer.name} · {situation.engineer.rating} stars · Unity vetted since{" "}
            {situation.engineer.vettedSince} · {situation.engineer.completedJobs} completed jobs.
          </p>
          <p className="mt-2 text-sm text-slate-700">{situation.financialClarity}</p>
          <div className="mt-4 flex gap-3">
            <button type="button" className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
              Change time
            </button>
            <button type="button" className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
              Cancel
            </button>
            <Link href="/home" className="rounded-lg bg-slate-900 px-3 py-2 text-sm text-amber-200">
              Back home
            </Link>
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}
