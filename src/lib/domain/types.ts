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
  exchangeOptIn: boolean;
  hasCompletedOnboarding: boolean;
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
}

export interface ActivityItem {
  id: string;
  label: string;
  relativeDate: string;
  situationId: string;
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
  doNotDisturbStart: string;
  doNotDisturbEnd: string;
}

export interface OnboardingState {
  step: 1 | 2 | 3 | 4 | 5;
  connectedHomeDevices: string[];
  connectedCar: boolean;
  preferencesCaptured: boolean;
}

export interface PolicySummary {
  coverageType: string;
  summary: string;
  limit: string;
  exclusion: string;
}

export interface DataControl {
  id: "download" | "delete" | "pause-sharing" | "leave-exchange";
  title: string;
  description: string;
  immediate: boolean;
}
