import type { NotificationEvent, NotificationType, NudgeCategory } from "@/lib/domain/types";

const FOUR_HOURS_MS = 4 * 60 * 60 * 1000;

const notificationLimits: Record<NotificationType, number | null> = {
  "action-taken": null,
  "heads-up": 2,
  "wellbeing-nudge": 1,
  "exchange-insight": 1,
  admin: null,
};

export function withinFrequencyCap(type: NotificationType, eventsThisMonth: NotificationEvent[]): boolean {
  const cap = notificationLimits[type];
  if (cap === null) {
    return true;
  }

  const count = eventsThisMonth.filter((event) => event.type === type).length;
  return count < cap;
}

export function respectsFourHourWindow(events: NotificationEvent[], candidateDateIso: string): boolean {
  const candidateMs = new Date(candidateDateIso).getTime();
  return events.every((event) => Math.abs(candidateMs - new Date(event.sentAt).getTime()) >= FOUR_HOURS_MS);
}

export function nextNudgeCategory(previous: NudgeCategory | null): NudgeCategory {
  if (!previous) {
    return "massage";
  }

  const order: NudgeCategory[] = ["massage", "physio", "financial"];
  const index = order.indexOf(previous);
  return order[(index + 1) % order.length];
}

export function nudgeSuppressed(options: {
  hasActiveClaim: boolean;
  postAccidentWindow: boolean;
  hardshipFlag: boolean;
}): boolean {
  return options.hasActiveClaim || options.postAccidentWindow || options.hardshipFlag;
}

export function shouldShowExchangeTab(exchangeOptIn: boolean): boolean {
  return exchangeOptIn;
}

export function assertPolicyNeverPricingDataStatement(statement: string): boolean {
  const neverPremium = statement.includes("never used to change your premium");
  if (!neverPremium) return false;
  return (
    statement.includes("Pricing decisions") ||
    statement.toLowerCase().includes("behavioral data")
  );
}
