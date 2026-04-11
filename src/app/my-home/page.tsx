import { AppShell } from "@/components/layout/AppShell";
import { SpecTable } from "@/components/ui/SpecTable";
import { homeSignalRules } from "@/lib/data/mock/fixtures";

export default function MyHomePage() {
  return (
    <AppShell
      title="My Home"
      intro="Property health view framed around prevention and useful actions, never around insurer risk scoring."
    >
      <SpecTable
        headers={["Signal", "Source", "Unity action", "Trigger", "Customer message"]}
        rows={homeSignalRules.map((rule) => [
          rule.signal,
          rule.sourceDevice,
          rule.action,
          rule.triggerType,
          rule.customerMessage,
        ])}
      />
    </AppShell>
  );
}
