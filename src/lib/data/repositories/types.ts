import type {
  ActivityItem,
  CarSignalRule,
  CommunicationPreferences,
  CustomerProfile,
  DataControl,
  HomeSignalRule,
  NotificationEvent,
  PolicySummary,
  PrivacyPreferences,
  Situation,
  WellbeingCredit,
} from "@/lib/domain/types";

export type CustomerProfileUpdate = Partial<
  Pick<CustomerProfile, "firstName" | "lastName" | "email" | "phone">
>;

export interface UnityRepository {
  getCustomerProfile(): Promise<CustomerProfile>;
  updateCustomerProfile(patch: CustomerProfileUpdate): Promise<CustomerProfile>;
  /** Demo stub: validates non-empty passwords only; no persistence. */
  changePassword(input: { currentPassword: string; nextPassword: string }): Promise<void>;
  updateExchangeOptIn(enabled: boolean): Promise<CustomerProfile>;
  completeOnboarding(): Promise<CustomerProfile>;
  getActiveSituations(): Promise<Situation[]>;
  getRecentActivity(): Promise<ActivityItem[]>;
  getHomeSignalRules(): Promise<HomeSignalRule[]>;
  getCarSignalRules(): Promise<CarSignalRule[]>;
  getWellbeingCredits(): Promise<WellbeingCredit[]>;
  /** Demo: updates session allocations and labels shown on Yours to Use. */
  updateWellbeingCredits(credits: WellbeingCredit[]): Promise<WellbeingCredit[]>;
  getNotificationHistory(): Promise<NotificationEvent[]>;
  getCommunicationPreferences(): Promise<CommunicationPreferences>;
  updateCommunicationPreferences(
    preferences: Partial<CommunicationPreferences>,
  ): Promise<CommunicationPreferences>;
  getPrivacyPreferences(): Promise<PrivacyPreferences>;
  updatePrivacyPreferences(patch: Partial<PrivacyPreferences>): Promise<PrivacyPreferences>;
  getPolicySummaries(): Promise<PolicySummary[]>;
  getDataControls(): Promise<DataControl[]>;
}
