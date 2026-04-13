"use client";

import { SettingsControlRow } from "@/components/settings/SettingsControlRow";
import { Label } from "@/components/ui/label";
import { SectionCard } from "@/components/ui/SectionCard";
import { Switch } from "@/components/ui/switch";
import type { NudgeFrequency } from "@/lib/domain/types";
import { useAppState } from "@/lib/providers/app-state";
import { cn } from "@/lib/utils";

const nudgeOptions: { value: NudgeFrequency; label: string; hint: string }[] = [
  { value: "off", label: "Off", hint: "No wellbeing nudges" },
  { value: "light", label: "Light", hint: "At most one nudge per fortnight" },
  { value: "standard", label: "Standard", hint: "Balanced cadence" },
  { value: "often", label: "Often", hint: "More frequent tips when relevant" },
];

const timeOptions = ["07:00", "08:00", "09:00", "12:00", "18:00", "21:00", "22:00", "23:00"];

export function NotificationSettingsForm() {
  const { preferences, updatePreferences } = useAppState();

  if (!preferences) {
    return <p className="text-sm text-muted-foreground">Loading notification preferences…</p>;
  }

  return (
    <div className="grid gap-6">
      <SectionCard title="Channels">
        <div>
          <SettingsControlRow
            title="Push notifications"
            description="Real-time updates when something is sorted or needs a quick decision."
            action={
              <Switch
                checked={preferences.allowPush}
                onCheckedChange={(v) => void updatePreferences({ allowPush: v })}
              />
            }
          />
          <SettingsControlRow
            title="SMS"
            description="Short texts for time-sensitive events, such as engineer on the way."
            action={
              <Switch checked={preferences.allowSms} onCheckedChange={(v) => void updatePreferences({ allowSms: v })} />
            }
          />
          <SettingsControlRow
            title="Email"
            description="Summaries, receipts, and non-urgent wellbeing suggestions."
            action={
              <Switch
                checked={preferences.allowEmail}
                onCheckedChange={(v) => void updatePreferences({ allowEmail: v })}
              />
            }
          />
        </div>
      </SectionCard>

      <SectionCard title="Wellbeing nudges">
        <div className="mb-6">
          <SettingsControlRow
            title="Allow wellbeing nudges"
            description="Turn off to stop tips entirely, regardless of frequency below."
            action={
              <Switch
                checked={preferences.allowNudges}
                onCheckedChange={(v) => void updatePreferences({ allowNudges: v })}
              />
            }
          />
        </div>
        <fieldset>
          <legend className="text-sm font-medium text-foreground">Nudge frequency</legend>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {nudgeOptions.map((opt) => {
              const selected = preferences.nudgeFrequency === opt.value;
              return (
                <label
                  key={opt.value}
                  className={cn(
                    "flex cursor-pointer flex-col rounded-lg border p-3 text-sm transition-colors",
                    selected ? "border-primary bg-primary/5" : "border-border hover:bg-muted/40",
                    !preferences.allowNudges && "pointer-events-none opacity-50",
                  )}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="nudge-frequency"
                      value={opt.value}
                      checked={selected}
                      disabled={!preferences.allowNudges}
                      onChange={() => void updatePreferences({ nudgeFrequency: opt.value })}
                      className="size-4 accent-primary"
                    />
                    <span className="font-medium">{opt.label}</span>
                  </div>
                  <span className="text-muted-foreground mt-1 pl-6 text-xs">{opt.hint}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </SectionCard>

      <SectionCard title="Quiet hours">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="dnd-start">Do not disturb from</Label>
            <select
              id="dnd-start"
              className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:bg-input/30"
              value={preferences.doNotDisturbStart}
              onChange={(e) => void updatePreferences({ doNotDisturbStart: e.target.value })}
            >
              {timeOptions.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="dnd-end">Until</Label>
            <select
              id="dnd-end"
              className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:bg-input/30"
              value={preferences.doNotDisturbEnd}
              onChange={(e) => void updatePreferences({ doNotDisturbEnd: e.target.value })}
            >
              {timeOptions.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
