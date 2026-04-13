import {
  activeSituations,
  carSignalRules,
  communicationPreferences,
  customerProfile,
  dataControls,
  homeSignalRules,
  notificationHistory,
  policySummaries,
  privacyPreferences,
  recentActivity,
  wellbeingCredits,
} from "@/lib/data/mock/fixtures";
import type {
  CommunicationPreferences,
  CustomerProfile,
  PrivacyPreferences,
  WellbeingCredit,
} from "@/lib/domain/types";
import type { UnityRepository } from "@/lib/data/repositories/types";

let profileState: CustomerProfile = { ...customerProfile };
let prefsState: CommunicationPreferences = { ...communicationPreferences };
let privacyState: PrivacyPreferences = { ...privacyPreferences };
let creditsState: WellbeingCredit[] = wellbeingCredits.map((c) => ({ ...c }));

export const mockRepository: UnityRepository = {
  async getCustomerProfile() {
    return { ...profileState };
  },
  async updateCustomerProfile(patch) {
    profileState = { ...profileState, ...patch };
    return { ...profileState };
  },
  async changePassword({ currentPassword, nextPassword }) {
    if (!currentPassword.trim() || !nextPassword.trim()) {
      throw new Error("Please fill in all password fields.");
    }
    if (nextPassword.length < 10) {
      throw new Error("New password must be at least 10 characters.");
    }
  },
  async updateExchangeOptIn(enabled: boolean) {
    profileState = { ...profileState, exchangeOptIn: enabled };
    return { ...profileState };
  },
  async completeOnboarding() {
    profileState = { ...profileState, hasCompletedOnboarding: true };
    return { ...profileState };
  },
  async getActiveSituations() {
    return [...activeSituations];
  },
  async getRecentActivity() {
    return [...recentActivity];
  },
  async getHomeSignalRules() {
    return [...homeSignalRules];
  },
  async getCarSignalRules() {
    return [...carSignalRules];
  },
  async getWellbeingCredits() {
    return creditsState.map((c) => ({ ...c }));
  },
  async updateWellbeingCredits(next: WellbeingCredit[]) {
    const sanitized = next.map((c) => {
      const total = Math.max(1, Math.min(99, Math.round(Number(c.total)) || 1));
      const remaining = Math.max(0, Math.min(total, Math.round(Number(c.remaining)) || 0));
      return {
        ...c,
        total,
        remaining,
        label: c.label.trim() || "Benefit",
        detail: c.detail.trim() || "-",
      };
    });
    creditsState = sanitized;
    return creditsState.map((c) => ({ ...c }));
  },
  async getNotificationHistory() {
    return [...notificationHistory];
  },
  async getCommunicationPreferences() {
    return { ...prefsState };
  },
  async updateCommunicationPreferences(preferences) {
    prefsState = { ...prefsState, ...preferences };
    return { ...prefsState };
  },
  async getPrivacyPreferences() {
    return { ...privacyState };
  },
  async updatePrivacyPreferences(patch) {
    privacyState = { ...privacyState, ...patch };
    return { ...privacyState };
  },
  async getPolicySummaries() {
    return [...policySummaries];
  },
  async getDataControls() {
    return [...dataControls];
  },
};
