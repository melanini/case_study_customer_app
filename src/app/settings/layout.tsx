import type { ReactNode } from "react";

import { AppShell } from "@/components/layout/AppShell";
import { SettingsTabs } from "@/components/settings/SettingsTabs";

export default function SettingsLayout({ children }: { children: ReactNode }) {
  return (
    <AppShell
      title="Settings"
      intro=""
    >
      <SettingsTabs />
      {children}
    </AppShell>
  );
}
