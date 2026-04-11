"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { getUnityRepository } from "@/lib/data/repositories";
import type {
  CommunicationPreferences,
  CustomerProfile,
  NotificationEvent,
  Situation,
  WellbeingCredit,
} from "@/lib/domain/types";

interface AppStateContextValue {
  profile: CustomerProfile | null;
  activeSituations: Situation[];
  notifications: NotificationEvent[];
  credits: WellbeingCredit[];
  preferences: CommunicationPreferences | null;
  setExchangeOptIn: (value: boolean) => Promise<void>;
  completeOnboarding: () => Promise<void>;
  updatePreferences: (patch: Partial<CommunicationPreferences>) => Promise<void>;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const repository = getUnityRepository();
  const [profile, setProfile] = useState<CustomerProfile | null>(null);
  const [activeSituations, setActiveSituations] = useState<Situation[]>([]);
  const [notifications, setNotifications] = useState<NotificationEvent[]>([]);
  const [credits, setCredits] = useState<WellbeingCredit[]>([]);
  const [preferences, setPreferences] = useState<CommunicationPreferences | null>(null);

  useEffect(() => {
    async function load() {
      const [nextProfile, nextSituations, nextNotifications, nextCredits, nextPreferences] = await Promise.all([
        repository.getCustomerProfile(),
        repository.getActiveSituations(),
        repository.getNotificationHistory(),
        repository.getWellbeingCredits(),
        repository.getCommunicationPreferences(),
      ]);

      setProfile(nextProfile);
      setActiveSituations(nextSituations);
      setNotifications(nextNotifications);
      setCredits(nextCredits);
      setPreferences(nextPreferences);
    }

    void load();
  }, [repository]);

  const value = useMemo<AppStateContextValue>(
    () => ({
      profile,
      activeSituations,
      notifications,
      credits,
      preferences,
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
    }),
    [activeSituations, credits, notifications, preferences, profile, repository],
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
