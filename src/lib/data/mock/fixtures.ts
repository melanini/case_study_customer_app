import type {
  ActivityItem,
  AnnualCoverageSpendLine,
  CarSignalRule,
  CommunicationPreferences,
  CustomerProfile,
  DataControl,
  HomeIoTDevice,
  HomeSignalRule,
  MemberContractOverview,
  NotificationEvent,
  NudgeCategory,
  PolicySummary,
  PrivacyPreferences,
  Situation,
  WellbeingCredit,
} from "@/lib/domain/types";

/** Unity-vetted partner shown on Yours to Use (mock availability). */
export interface WellbeingPartnerSuggestion {
  roleLabel: string;
  name: string;
  credential: string;
  locality: string;
  nextSlotLabel: string;
}

export const wellbeingPartnerSuggestions: Record<NudgeCategory, WellbeingPartnerSuggestion> = {
  massage: {
    roleLabel: "Approved massage therapist",
    name: "Mira Kellen · Studio Solis",
    credential: "EMR/RME recognised · deep tissue & sports",
    locality: "Zürich Kreis 4",
    nextSlotLabel: "Tue 15 Apr · 18:30",
  },
  physio: {
    roleLabel: "Approved physiotherapist",
    name: "Dr. Jonas Weber · MoveWell Physio",
    credential: "HES-SO MSc · musculoskeletal & return-to-sport",
    locality: "Oerlikon clinic or video",
    nextSlotLabel: "Wed 16 Apr · 12:15",
  },
  financial: {
    roleLabel: "Approved financial planner",
    name: "Priya Nair · ClearPath Advisors",
    credential: "CFP® · cashflow, pensions, and protection",
    locality: "Video-first · Bern office by appointment",
    nextSlotLabel: "Mon 14 Apr · 09:00",
  },
};

export const customerProfile: CustomerProfile = {
  id: "cust-01",
  firstName: "Alex",
  lastName: "Jordan",
  email: "alex.jordan@example.com",
  phone: "+44 7700 900123",
  exchangeOptIn: false,
  hasCompletedOnboarding: false,
};

export const activeSituations: Situation[] = [
  {
    id: "situation-oil-heating-fault",
    title: "Oil heating burner fault",
    detectedAt: "Tuesday 11:43pm",
    summary: "Your oil heating system flagged an unusual burner fault overnight.",
    reassurance:
      "We've booked a heating engineer for tomorrow morning. Your home will be warm — nothing you need to do.",
    whatHappened:
      "The burner reported fault cycles overnight — often soot buildup, electrode wear, or a marginal flame signal after long winter runs. A qualified technician can clear, test, and recalibrate in one visit.",
    actionsTaken: [
      "Interpreted the overnight burner fault signal",
      "Matched you with a Unity-vetted heating engineer",
      "Checked your calendar for a workable morning slot",
      "Booked for tomorrow morning",
    ],
    engineer: {
      name: "Heizung Zürich AG",
      rating: 4.9,
      vettedSince: "2019",
      completedJobs: 847,
    },
    financialClarity:
      "Covered under your home emergency cover. The engineer confirms any parts needed before work begins.",
    status: "active",
    triggerType: "auto-book",
  },
  {
    id: "situation-humidity-damp",
    title: "Humidity spike (48hrs)",
    detectedAt: "Wednesday 6:12am",
    summary: "Humidity spike over 48 hours — damp risk flagged",
    reassurance: "One tap confirms the visit — we keep everything else moving.",
    whatHappened:
      "Your bathroom humidity sensor stayed elevated for two days while airflow was limited. That pattern often precedes condensation issues — a damp assessor can rule out anything serious early.",
    actionsTaken: [
      "Reviewed sensor history (48hr window)",
      "Matched you with a damp remediation assessor on the Unity network",
      "Compared two windows against your diary",
    ],
    engineer: {
      name: "Harbor DampCare",
      rating: 4.8,
      vettedSince: "2020",
      completedJobs: 512,
    },
    financialClarity: "Assessment visit is covered under your home care bundle; any remedial work would be quoted before it starts.",
    status: "active",
    triggerType: "offered",
    slotNudge: {
      suggestedWindow: "Thu 10 Apr · 2–4pm",
      calendarNote: "Fits your usual WFH afternoon — clearer than the early slot we first held.",
      contextLine: "Damp remediation assessor · video triage first, then on-site if needed",
      ctaLabel: "Accept slot",
    },
  },
];

export const recentActivity: ActivityItem[] = [
  { id: "act-1", label: "Smoke alarm battery sent", relativeDate: "3d", situationId: "situation-oil-heating-fault" },
  { id: "act-2", label: "MOT booked - 14 March", relativeDate: "1w", situationId: "situation-oil-heating-fault" },
  { id: "act-3", label: "Damp check completed", relativeDate: "3w", situationId: "situation-oil-heating-fault" },
];

export const homeIoTDevices: HomeIoTDevice[] = [
  {
    id: "iot-thermo-1",
    name: "Nest Learning Thermostat",
    kind: "thermostat",
    room: "Living room",
    health: "connected",
    lastSeenLabel: "Live · 2m ago",
  },
  {
    id: "iot-boiler-1",
    name: "Oil burner monitor",
    kind: "boiler-bridge",
    room: "Utility",
    health: "connected",
    lastSeenLabel: "Live · 2m ago",
  },
  {
    id: "iot-hum-1",
    name: "Aqara humidity sensor",
    kind: "humidity",
    room: "Bathroom",
    health: "degraded",
    lastSeenLabel: "Last packet · 18m ago",
    healthHint: "Weak Zigbee path — try moving the hub or adding a repeater.",
  },
  {
    id: "iot-smoke-1",
    name: "Nest Protect",
    kind: "smoke",
    room: "Hallway",
    health: "connected",
    lastSeenLabel: "Live · 5m ago",
  },
  {
    id: "iot-hub-1",
    name: "Home hub (Matter)",
    kind: "hub",
    room: "Kitchen shelf",
    health: "offline",
    lastSeenLabel: "Last seen · 6h ago",
    healthHint: "Hub lost mains briefly; reconnect power or check the fuse spur.",
  },
  {
    id: "iot-door-1",
    name: "Front door sensor",
    kind: "other",
    room: "Entrance",
    health: "connected",
    lastSeenLabel: "Live · 1m ago",
  },
];

export const homeSignalRules: HomeSignalRule[] = [
  {
    signal: "Oil heating burner fault",
    sourceDevice: "Connected burner / tank sensor",
    action: "Books approved heating engineer, next morning slot",
    triggerType: "auto-book",
    customerMessage:
      "Your oil heating system flagged an unusual burner fault overnight. We've booked a heating engineer for tomorrow morning. Your home will be warm — nothing you need to do.",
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
    signal: "Service due",
    source: "Telematics",
    action: "Books preferred garage and checks calendar",
    triggerType: "auto-book",
    experience: "",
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
    experience: "",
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
    body: "Your oil heating burner signal looks a little unusual. Nothing urgent — want us to keep an eye on it?",
    sentAt: "2026-03-04T11:00:00.000Z",
  },
];

export const communicationPreferences: CommunicationPreferences = {
  allowPush: true,
  allowSms: true,
  allowEmail: true,
  allowNudges: true,
  nudgeFrequency: "standard",
  doNotDisturbStart: "21:00",
  doNotDisturbEnd: "08:00",
};

export const privacyPreferences: PrivacyPreferences = {
  dataSharingPaused: false,
  lastDataExportRequestedAt: null,
  dataDeletionRequestedAt: null,
};

export const memberContractOverview: MemberContractOverview = {
  policyReference: "UNH-204884-AX",
  planName: "Unity Handled It — Home & Motor Plus",
  periodStartLabel: "15 March 2026",
  periodEndLabel: "14 March 2027",
  renewalDateLabel: "15 March 2027",
  autoRenew: true,
  spendWindowLabel: "15 March 2025 – 14 March 2026",
};

export const annualCoverageSpendLines: AnnualCoverageSpendLine[] = [
  {
    category: "Home emergency",
    amountChf: 2090,
    examples: "Oil heating repair, leak isolation, out-of-hours electrician",
  },
  {
    category: "Motor",
    amountChf: 715,
    examples: "Windscreen chip, recovery after non-fault incident",
  },
  {
    category: "Wellbeing & prevention",
    amountChf: 195,
    examples: "Physio session, damp early assessment",
  },
];

export const policySummaries: PolicySummary[] = [
  {
    coverageType: "Home emergency",
    summary: "When something urgent breaks at home, Unity finds vetted trades and covers eligible costs up to your cap.",
    limit: "Up to CHF 12,000 per policy year",
    exclusion: "Everyday wear, planned work, and upgrades are outside this emergency cover.",
    policyCardKind: "home",
    limitHeadline: "CHF 12,000",
    limitQualifier: "per policy year",
    ceilingLimitChf: 12000,
    ceilingUsedChf: 3840,
    topics: [
      {
        id: "home-heat",
        label: "Heating & oil",
        legendLabel: "Heating",
        blurb: "No heat, burner faults, or sudden breakdowns.",
        iconId: "flame",
        weight: 34,
      },
      {
        id: "home-water",
        label: "Bursts & leaks",
        legendLabel: "Bursts",
        blurb: "Water escaping inside the home that needs an urgent stop.",
        iconId: "droplets",
        weight: 28,
      },
      {
        id: "home-power",
        label: "Electrical failures",
        legendLabel: "Electrical",
        blurb: "Loss of safe power, sparking, or failed consumer unit.",
        iconId: "zap",
        weight: 22,
      },
      {
        id: "home-access",
        label: "Locks & access",
        legendLabel: "Locks",
        blurb: "Locked out or broken door lock that leaves you exposed.",
        iconId: "keyRound",
        weight: 16,
      },
    ],
    exclusionBullets: [
      "Cosmetic upgrades and redecorating",
      "Planned servicing and annual boiler checks",
      "Slow leaks you’ve known about for weeks",
    ],
  },
  {
    coverageType: "Motor interruption",
    summary: "After a covered incident on the road, Unity coordinates repairs, recovery, and a replacement vehicle when eligible.",
    limit: "Up to CHF 35,000 per incident",
    exclusion: "High-risk driving and anyone not named on your policy stay outside this cover.",
    policyCardKind: "motor",
    limitHeadline: "CHF 35,000",
    limitQualifier: "per incident",
    ceilingLimitChf: 35000,
    ceilingUsedChf: 12400,
    topics: [
      {
        id: "motor-crash",
        label: "Accident support",
        legendLabel: "Accident",
        blurb: "Triage, liability clarity, and approved repair network.",
        iconId: "carFront",
        weight: 38,
      },
      {
        id: "motor-glass",
        label: "Glass & body",
        legendLabel: "Glass",
        blurb: "Windscreen chips and glass replacement from a covered event.",
        iconId: "shield",
        weight: 24,
      },
      {
        id: "motor-tow",
        label: "Recovery & tow",
        legendLabel: "Recovery",
        blurb: "Getting you and the car off the road to a safe place.",
        iconId: "truck",
        weight: 22,
      },
      {
        id: "motor-mobility",
        label: "Mobility",
        legendLabel: "Mobility",
        blurb: "Replacement car or onward travel when your policy allows.",
        iconId: "carTaxi",
        weight: 16,
      },
    ],
    exclusionBullets: [
      "Track days and timed events",
      "Damage while an unlicensed driver is at the wheel",
      "Wear items like tyres and brakes unless tied to a covered incident",
    ],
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
