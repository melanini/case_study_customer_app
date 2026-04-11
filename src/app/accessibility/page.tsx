import { AppShell } from "@/components/layout/AppShell";
import { SectionCard } from "@/components/ui/SectionCard";

export default function AccessibilityPage() {
  return (
    <AppShell
      title="Accessibility and Inclusion"
      intro="Accessibility is product quality. Core interactions remain readable, operable, and calm under stress."
    >
      <div className="grid gap-4 md:grid-cols-2">
        <SectionCard title="Screen readers">
          <p className="text-sm text-slate-700">VoiceOver and TalkBack labels included on all key controls.</p>
        </SectionCard>
        <SectionCard title="Text scale">
          <p className="text-sm text-slate-700">Body text baseline and layouts support high zoom without clipping.</p>
        </SectionCard>
        <SectionCard title="Plain English">
          <p className="text-sm text-slate-700">Insurance jargon removed in favor of direct and understandable copy.</p>
        </SectionCard>
        <SectionCard title="Low connectivity">
          <p className="text-sm text-slate-700">Recent activity and credit state remain available when offline.</p>
        </SectionCard>
      </div>
    </AppShell>
  );
}
