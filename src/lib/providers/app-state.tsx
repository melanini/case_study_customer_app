"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { getUnityRepository } from "@/lib/data/repositories";
import type {
  CommunicationPreferences,
  CustomerProfile,
  NotificationEvent,
  PrivacyPreferences,
  Situation,
  WellbeingCredit,
} from "@/lib/domain/types";
import type { CustomerProfileUpdate } from "@/lib/data/repositories/types";

interface AppStateContextValue {
  profile: CustomerProfile | null;
  activeSituations: Situation[];
  notifications: NotificationEvent[];
  credits: WellbeingCredit[];
  updateCredits: (next: WellbeingCredit[]) => Promise<void>;
  preferences: CommunicationPreferences | null;
  privacy: PrivacyPreferences | null;
  setExchangeOptIn: (value: boolean) => Promise<void>;
  completeOnboarding: () => Promise<void>;
  updatePreferences: (patch: Partial<CommunicationPreferences>) => Promise<void>;
  updateProfile: (patch: CustomerProfileUpdate) => Promise<void>;
  changePassword: (input: { currentPassword: string; nextPassword: string }) => Promise<void>;
  updatePrivacy: (patch: Partial<PrivacyPreferences>) => Promise<void>;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const repository = getUnityRepository();
  const [profile, setProfile] = useState<CustomerProfile | null>(null);
  const [activeSituations, setActiveSituations] = useState<Situation[]>([]);
  const [notifications, setNotifications] = useState<NotificationEvent[]>([]);
  const [credits, setCredits] = useState<WellbeingCredit[]>([]);
  const [preferences, setPreferences] = useState<CommunicationPreferences | null>(null);
  const [privacy, setPrivacy] = useState<PrivacyPreferences | null>(null);

  useEffect(() => {
    async function load() {
      const [nextProfile, nextSituations, nextNotifications, nextCredits, nextPreferences, nextPrivacy] =
        await Promise.all([
          repository.getCustomerProfile(),
          repository.getActiveSituations(),
          repository.getNotificationHistory(),
          repository.getWellbeingCredits(),
          repository.getCommunicationPreferences(),
          repository.getPrivacyPreferences(),
        ]);

      setProfile(nextProfile);
      setActiveSituations(nextSituations);
      setNotifications(nextNotifications);
      setCredits(nextCredits);
      setPreferences(nextPreferences);
      setPrivacy(nextPrivacy);
    }

    void load();
  }, [repository]);

  const value = useMemo<AppStateContextValue>(
    () => ({
      profile,
      activeSituations,
      notifications,
      credits,
      updateCredits: async (next) => {
        const saved = await repository.updateWellbeingCredits(next);
        setCredits(saved);
      },
      preferences,
      privacy,
      setExchangeOptIn: async (enabled) => {
        const next = await repository.updateExchangeOptIn(enabled);
        setProfile(next);
      },
      completeOnboarding: async () => {
        const next = await repository.completeOnboarding();
        setProfile(next);
      },
      updatePreferences: async (patch) => {
        const next = await repository.updateCommunicationPreferences(patch);
        setPreferences(next);
      },
      updateProfile: async (patch) => {
        const next = await repository.updateCustomerProfile(patch);
        setProfile(next);
      },
      changePassword: async (input) => {
        await repository.changePassword(input);
      },
      updatePrivacy: async (patch) => {
        const next = await repository.updatePrivacyPreferences(patch);
        setPrivacy(next);
      },
    }),
    [activeSituations, credits, notifications, preferences, privacy, profile, repository],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error("useAppState must be used within AppStateProvider.");
  }
  return context;
}
