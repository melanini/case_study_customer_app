import type {
  ActivityItem,
  CarSignalRule,
  CommunicationPreferences,
  CustomerProfile,
  DataControl,
  HomeSignalRule,
  NotificationEvent,
  PolicySummary,
  Situation,
  WellbeingCredit,
} from "@/lib/domain/types";

export const customerProfile: CustomerProfile = {
  id: "cust-01",
  firstName: "Alex",
  exchangeOptIn: false,
  hasCompletedOnboarding: false,
};

export const activeSituations: Situation[] = [
  {
    id: "situation-boiler-pressure",
    title: "Boiler pressure issue",
    detectedAt: "Tuesday 11:43pm",
    summary: "Boiler pressure issue spotted last night",
    reassurance: "Nothing you need to do.",
    whatHappened:
      "Your boiler's pressure sensor flagged an unusual drop. Usually means a minor pressure valve issue and is straightforward to fix.",
    actionsTaken: ["Diagnosed the signal", "Found an engineer", "Checked your calendar", "Booked for tomorrow 9-11am"],
    engineer: {
      name: "Mike's Heating",
      rating: 4.9,
      vettedSince: "2019",
      completedJobs: 847,
    },
    financialClarity: "Covered under your home emergency cover. Mike will confirm final parts list on site.",
    status: "active",
    triggerType: "auto-book",
  },
];

export const recentActivity: ActivityItem[] = [
  { id: "act-1", label: "Smoke alarm battery sent", relativeDate: "3d", situationId: "situation-boiler-pressure" },
  { id: "act-2", label: "MOT booked - 14 March", relativeDate: "1w", situationId: "situation-boiler-pressure" },
  { id: "act-3", label: "Damp check completed", relativeDate: "3w", situationId: "situation-boiler-pressure" },
];

export const homeSignalRules: HomeSignalRule[] = [
  {
    signal: "Boiler pressure drop",
    sourceDevice: "Smart thermostat / boiler sensor",
    action: "Books approved engineer, next AM slot",
    triggerType: "auto-book",
    customerMessage: "We spotted something with your boiler. Engineer booked Tuesday 9am. Nothing you need to do.",
  },
  {
    signal: "Humidity spike (48hrs)",
    sourceDevice: "Smart humidity sensor",
    action: "Arranges free remediation assessment",
    triggerType: "auto-book",
    customerMessage: "We've arranged a free damp check this week. Someone will confirm the time shortly.",
  },
  {
    signal: "Single anomalous reading",
    sourceDevice: "Any",
    action: "Monitor for 48hrs",
    triggerType: "watch-only",
    customerMessage: "No message is sent unless the pattern persists.",
  },
];

export const carSignalRules: CarSignalRule[] = [
  {
    signal: "Service due (pattern-based)",
    source: "Telematics",
    action: "Books preferred garage and checks calendar",
    triggerType: "auto-book",
    experience: "Your car is due a service. Booked at Garage X, Saturday 10am - works with your diary.",
  },
  {
    signal: "Accident detected",
    source: "Telematics impact sensor",
    action: "Phone call within 90 seconds and replacement car initiated",
    triggerType: "immediate-call",
    experience: "Phone rings quickly: We're on it. Is everyone okay?",
  },
  {
    signal: "Tyre pressure low",
    source: "Connected car API",
    action: "Nearest partner tyre centre flagged",
    triggerType: "offered",
    experience: "One tyre is running low. Want us to book you into a centre this week?",
  },
];

export const wellbeingCredits: WellbeingCredit[] = [
  {
    category: "massage",
    label: "Massage and bodywork",
    total: 3,
    remaining: 2,
    detail: "45-60 minutes with vetted partners.",
  },
  {
    category: "physio",
    label: "Physiotherapy",
    total: 3,
    remaining: 3,
    detail: "In-person or video sessions available.",
  },
  {
    category: "financial",
    label: "Financial wellbeing",
    total: 3,
    remaining: 3,
    detail: "A conversation, not a sales pitch.",
  },
];

export const notificationHistory: NotificationEvent[] = [
  {
    id: "n-1",
    type: "action-taken",
    title: "Sorted.",
    body: "A replacement battery for your smoke alarm is in the post. Should arrive Thursday.",
    sentAt: "2026-03-01T09:00:00.000Z",
  },
  {
    id: "n-2",
    type: "heads-up",
    title: "Heads up",
    body: "Your boiler is showing an unusual reading. Nothing urgent - want us to keep an eye on it?",
    sentAt: "2026-03-04T11:00:00.000Z",
  },
];

export const communicationPreferences: CommunicationPreferences = {
  allowPush: true,
  allowSms: true,
  allowEmail: true,
  allowNudges: true,
  doNotDisturbStart: "21:00",
  doNotDisturbEnd: "08:00",
};

export const policySummaries: PolicySummary[] = [
  {
    coverageType: "Home emergency",
    summary: "Covers urgent boiler, leak, and electrical issues with rapid trades dispatch.",
    limit: "Up to GBP 10,000 per policy year",
    exclusion: "Cosmetic upgrades and planned maintenance",
  },
  {
    coverageType: "Motor interruption",
    summary: "Covers incident support, repairs, and replacement car coordination after accidents.",
    limit: "Up to GBP 30,000 per incident",
    exclusion: "Track use and unlicensed drivers",
  },
];

export const dataControls: DataControl[] = [
  {
    id: "download",
    title: "Download all my data",
    description: "Complete export in standard format within 24 hours.",
    immediate: true,
  },
  {
    id: "delete",
    title: "Delete my data",
    description: "Deletion starts immediately with clear consequences shown first.",
    immediate: true,
  },
  {
    id: "pause-sharing",
    title: "Pause all data sharing",
    description: "Intervention monitoring pauses while subscription and wellbeing credits remain active.",
    immediate: true,
  },
  {
    id: "leave-exchange",
    title: "Leave the Exchange",
    description: "Immediate opt-out. No questions. No subscription consequences.",
    immediate: true,
  },
];
