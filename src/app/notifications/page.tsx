import { AppShell } from "@/components/layout/AppShell";
import { SectionCard } from "@/components/ui/SectionCard";
import { SpecTable } from "@/components/ui/SpecTable";
import { notificationHistory } from "@/lib/data/mock/fixtures";
import { respectsFourHourWindow, withinFrequencyCap } from "@/lib/domain/rules";

export default function NotificationsPage() {
  const canSendHeadsUp = withinFrequencyCap("heads-up", notificationHistory);
  const windowOk = respectsFourHourWindow(notificationHistory, new Date().toISOString());

  return (
    <AppShell
      title="Notification Strategy"
      intro="Fewer, better notifications with strict frequency and timing constraints."
    >
      <div className="grid gap-4">
        <SectionCard title="System checks">
          <ul className="space-y-2 text-sm text-slate-700">
            <li>Heads Up monthly cap available: {canSendHeadsUp ? "Yes" : "No"}</li>
            <li>Four-hour spacing rule respected: {windowOk ? "Yes" : "No"}</li>
          </ul>
        </SectionCard>

        <SectionCard title="Notification examples">
          <SpecTable
            headers={["Type", "Example copy"]}
            rows={[
              ["Action Taken", "Sorted. A replacement battery for your smoke alarm is in the post."],
              ["Heads Up", "Your boiler is showing an unusual reading. Nothing urgent."],
              ["Wellbeing Nudge", "People who get a massage once a quarter report lower stress levels."],
              ["Exchange Insight", "Your seasonal homes report is ready."],
            ]}
          />
        </SectionCard>
      </div>
    </AppShell>
  );
}
