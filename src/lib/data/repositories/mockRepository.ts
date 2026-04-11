import {
  activeSituations,
  carSignalRules,
  communicationPreferences,
  customerProfile,
  dataControls,
  homeSignalRules,
  notificationHistory,
  policySummaries,
  recentActivity,
  wellbeingCredits,
} from "@/lib/data/mock/fixtures";
import type { CommunicationPreferences, CustomerProfile } from "@/lib/domain/types";
import type { UnityRepository } from "@/lib/data/repositories/types";

let profileState: CustomerProfile = { ...customerProfile };
let prefsState: CommunicationPreferences = { ...communicationPreferences };

export const mockRepository: UnityRepository = {
  async getCustomerProfile() {
    return { ...profileState };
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
    return [...wellbeingCredits];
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
  async getPolicySummaries() {
    return [...policySummaries];
  },
  async getDataControls() {
    return [...dataControls];
  },
};
