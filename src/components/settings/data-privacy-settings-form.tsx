"use client";

import { toast } from "sonner";

import { SettingsControlRow } from "@/components/settings/SettingsControlRow";
import { Button } from "@/components/ui/button";
import { SectionCard } from "@/components/ui/SectionCard";
import { Switch } from "@/components/ui/switch";
import { useAppState } from "@/lib/providers/app-state";

const premiumCallout = "Your behavioral data is never used to change your premium";

export function DataPrivacySettingsForm() {
  const { profile, privacy, setExchangeOptIn, updatePrivacy } = useAppState();

  if (!privacy || !profile) {
    return <p className="text-sm text-muted-foreground">Loading privacy settings…</p>;
  }

  async function handlePauseSharing(next: boolean) {
    try {
      await updatePrivacy({ dataSharingPaused: next });
      toast.success(next ? "Data sharing paused." : "Data sharing resumed.");
    } catch {
      toast.error("Could not update sharing.");
    }
  }

  async function handleExport() {
    try {
      await updatePrivacy({ lastDataExportRequestedAt: new Date().toISOString() });
      toast.success("Export requested. You will receive a secure link within 24 hours.");
    } catch {
      toast.error("Could not start export.");
    }
  }

  async function handleDeletion() {
    const ok = window.confirm(
      "Request permanent deletion of your Unity data? This starts an irreversible process after a short cooling-off period.",
    );
    if (!ok) return;
    try {
      await updatePrivacy({ dataDeletionRequestedAt: new Date().toISOString() });
      toast.success("Deletion request recorded. Support will confirm next steps.");
    } catch {
      toast.error("Could not record deletion request.");
    }
  }

  async function handleLeaveExchange() {
    const ok = window.confirm("Leave the Exchange? You can rejoin anytime from My Unity.");
    if (!ok) return;
    try {
      await setExchangeOptIn(false);
      toast.success("You have left the Exchange.");
    } catch {
      toast.error("Could not update Exchange membership.");
    }
  }

  return (
    <div className="grid gap-6">
      <SectionCard title="Your controls">
        <div className="divide-y divide-border/0">
          <SettingsControlRow
            title="Pause all data sharing"
            description="Pauses proactive monitoring and partner sharing. Your subscription and credits stay active."
            action={
              <Switch checked={privacy.dataSharingPaused} onCheckedChange={(v) => void handlePauseSharing(v)} />
            }
          />
          <SettingsControlRow
            title="Download all my data"
            description="Request a complete export in a standard, portable format."
            action={
              <div className="flex flex-col items-start gap-2 sm:items-end">
                <Button type="button" variant="outline" size="sm" onClick={() => void handleExport()}>
                  Request download
                </Button>
                {privacy.lastDataExportRequestedAt ? (
                  <span className="max-w-xs text-right text-xs text-muted-foreground">
                    Last requested: {new Date(privacy.lastDataExportRequestedAt).toLocaleString()}
                  </span>
                ) : null}
              </div>
            }
          />
          <SettingsControlRow
            title="Delete my data"
            description="Starts a permanent deletion request after confirmation. Separate from simply leaving the Exchange."
            action={
              <div className="flex flex-col items-start gap-2 sm:items-end">
                <Button type="button" variant="destructive" size="sm" onClick={() => void handleDeletion()}>
                  Request deletion
                </Button>
                {privacy.dataDeletionRequestedAt ? (
                  <span className="max-w-xs text-right text-xs text-destructive">
                    Requested: {new Date(privacy.dataDeletionRequestedAt).toLocaleString()}
                  </span>
                ) : null}
              </div>
            }
          />
          <SettingsControlRow
            title="Leave the Exchange"
            description="Opt out of insights and seasonal reports. No impact on core cover or handled situations."
            action={
              <div className="flex flex-col items-start gap-2 sm:items-end">
                <p className="text-xs text-muted-foreground">
                  Exchange: {profile.exchangeOptIn ? "Joined" : "Not joined"}
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={!profile.exchangeOptIn}
                  onClick={() => void handleLeaveExchange()}
                >
                  Leave Exchange
                </Button>
              </div>
            }
          />
        </div>
      </SectionCard>

      <SectionCard title="Premium and your data">
        <p className="bg-primary text-primary-foreground rounded-xl px-5 py-4 text-sm leading-relaxed shadow-inner">
          {premiumCallout}
        </p>
      </SectionCard>
    </div>
  );
}
