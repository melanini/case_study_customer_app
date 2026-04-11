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

export interface UnityRepository {
  getCustomerProfile(): Promise<CustomerProfile>;
  updateExchangeOptIn(enabled: boolean): Promise<CustomerProfile>;
  completeOnboarding(): Promise<CustomerProfile>;
  getActiveSituations(): Promise<Situation[]>;
  getRecentActivity(): Promise<ActivityItem[]>;
  getHomeSignalRules(): Promise<HomeSignalRule[]>;
  getCarSignalRules(): Promise<CarSignalRule[]>;
  getWellbeingCredits(): Promise<WellbeingCredit[]>;
  getNotificationHistory(): Promise<NotificationEvent[]>;
  getCommunicationPreferences(): Promise<CommunicationPreferences>;
  updateCommunicationPreferences(
    preferences: Partial<CommunicationPreferences>,
  ): Promise<CommunicationPreferences>;
  getPolicySummaries(): Promise<PolicySummary[]>;
  getDataControls(): Promise<DataControl[]>;
}
