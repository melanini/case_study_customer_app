import { AppShell } from "@/components/layout/AppShell";
import { SpecTable } from "@/components/ui/SpecTable";

export default function StatesEdgeCasesPage() {
  return (
    <AppShell
      title="States and Edge Cases"
      intro="Stress moments define trust. Every edge case has explicit behavior and tone."
    >
      <SpecTable
        headers={["Situation", "App behavior", "Communication", "Never happens"]}
        rows={[
          [
            "Customer cancels engineer",
            "Cancel immediately and offer rebooking.",
            "No problem. Let us know when to rebook.",
            "No friction or justification prompts.",
          ],
          [
            "Customer pauses data sharing",
            "Intervention layer pauses. Subscription and credits continue.",
            "Monitoring is paused. Your subscription and credits are unaffected.",
            "No reduced-tier language.",
          ],
          [
            "Trades no-show",
            "Detect and rebook same day.",
            "We are sorry. We are finding an alternative now.",
            "Customer never discovers no-show before Unity does.",
          ],
        ]}
      />
    </AppShell>
  );
}
