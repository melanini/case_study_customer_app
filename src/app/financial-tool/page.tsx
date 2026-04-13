import { AppShell } from "@/components/layout/AppShell";

export default function FinancialToolPage() {
  return (
    <AppShell
      title="Business case modeller"
      intro='Financial scenario modelling for the Unity "Handled It" case study.'
      contentClassName="max-w-none"
    >
      <div className="min-h-[min(85vh,900px)] w-full overflow-hidden rounded-xl border bg-muted/30 shadow-sm">
        <iframe
          title="Unity financial case study tool"
          src="/financial-tool/index.html"
          className="block h-[min(85vh,900px)] w-full min-h-[560px] border-0 bg-background"
        />
      </div>
    </AppShell>
  );
}
