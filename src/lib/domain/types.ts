export type TriggerType = "auto-book" | "offered" | "watch-only" | "immediate-call" | "notified";

export type NotificationType =
  | "action-taken"
  | "heads-up"
  | "wellbeing-nudge"
  | "exchange-insight"
  | "admin";

export type NudgeCategory = "massage" | "physio" | "financial";

export type SituationStatus = "active" | "resolved" | "monitoring";

export interface CustomerProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  exchangeOptIn: boolean;
  hasCompletedOnboarding: boolean;
}

/** How often wellbeing-style nudges may surface when enabled. */
export type NudgeFrequency = "off" | "light" | "standard" | "often";

export interface PrivacyPreferences {
  /** When true, proactive monitoring and partner data sharing pause (subscription unchanged). */
  dataSharingPaused: boolean;
  /** ISO timestamp of the last time the member requested a full data export. */
  lastDataExportRequestedAt: string | null;
  /** ISO timestamp when the member requested account data deletion (irreversible path). */
  dataDeletionRequestedAt: string | null;
}

/** When set, the home “active situation” card asks the member to confirm a suggested visit window. */
export interface SituationSlotNudge {
  suggestedWindow: string;
  calendarNote: string;
  contextLine: string;
  ctaLabel: string;
}

export interface Situation {
  id: string;
  title: string;
  detectedAt: string;
  summary: string;
  reassurance: string;
  whatHappened: string;
  actionsTaken: string[];
  engineer: {
    name: string;
    rating: number;
    vettedSince: string;
    completedJobs: number;
  };
  financialClarity: string;
  status: SituationStatus;
  triggerType: TriggerType;
  slotNudge?: SituationSlotNudge;
}

export interface ActivityItem {
  id: string;
  label: string;
  relativeDate: string;
  situationId: string;
}

/** Connection telemetry for sensors and hubs shown on My Home. */
export type HomeIoTConnectionHealth = "connected" | "degraded" | "offline";

export interface HomeIoTDevice {
  id: string;
  name: string;
  kind: "thermostat" | "humidity" | "smoke" | "hub" | "boiler-bridge" | "other";
  room: string;
  health: HomeIoTConnectionHealth;
  /** Human-readable freshness, e.g. "Live · 2m ago". */
  lastSeenLabel: string;
  /** Shown under the device when health is not connected. */
  healthHint?: string;
}

export interface HomeSignalRule {
  signal: string;
  sourceDevice: string;
  action: string;
  triggerType: TriggerType;
  customerMessage: string;
}

export interface CarSignalRule {
  signal: string;
  source: string;
  action: string;
  triggerType: TriggerType;
  experience: string;
}

export interface WellbeingCredit {
  category: NudgeCategory;
  label: string;
  total: number;
  remaining: number;
  detail: string;
}

export interface NotificationEvent {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  sentAt: string;
}

export interface CommunicationPreferences {
  allowPush: boolean;
  allowSms: boolean;
  allowEmail: boolean;
  allowNudges: boolean;
  /** Max cadence for wellbeing nudges when allowNudges is true. */
  nudgeFrequency: NudgeFrequency;
  doNotDisturbStart: string;
  doNotDisturbEnd: string;
}

export interface OnboardingState {
  step: 1 | 2 | 3 | 4 | 5;
  connectedHomeDevices: string[];
  connectedCar: boolean;
  preferencesCaptured: boolean;
}

/** Lucide icon key resolved in the policy coverage card UI. */
export type PolicyTopicIconId =
  | "flame"
  | "droplets"
  | "zap"
  | "keyRound"
  | "carFront"
  | "shield"
  | "truck"
  | "carTaxi"
  | "gauge";

export interface PolicyCoverageTopic {
  id: string;
  label: string;
  blurb: string;
  iconId: PolicyTopicIconId;
  /** Relative share for charts (any positive scale). */
  weight: number;
  /** Short axis label for bar charts (keeps columns aligned). */
  legendLabel?: string;
}

export interface PolicySummary {
  coverageType: string;
  summary: string;
  limit: string;
  /** One-line exclusions lead-in (shown above bullets). */
  exclusion: string;
  policyCardKind: "home" | "motor";
  topics: PolicyCoverageTopic[];
  exclusionBullets: string[];
  /** Large numeric headline beside the cap icon. */
  limitHeadline: string;
  /** Short qualifier under the headline, e.g. per policy year. */
  limitQualifier: string;
  /** Ceiling amount in CHF (must match limitHeadline). */
  ceilingLimitChf: number;
  /** Amount already paid or reserved toward this ceiling in the current period (mock). */
  ceilingUsedChf: number;
}

export interface DataControl {
  id: "download" | "delete" | "pause-sharing" | "leave-exchange";
  title: string;
  description: string;
  immediate: boolean;
}

/** Fictive bundled policy shown on My Unity for demo purposes. */
export interface MemberContractOverview {
  policyReference: string;
  planName: string;
  periodStartLabel: string;
  periodEndLabel: string;
  renewalDateLabel: string;
  autoRenew: boolean;
  /** Completed 12-month window the spend breakdown refers to. */
  spendWindowLabel: string;
}

/** Paid or arranged cover in the last policy year (mock totals for prototype UI). */
export interface AnnualCoverageSpendLine {
  category: string;
  amountChf: number;
  examples: string;
}
