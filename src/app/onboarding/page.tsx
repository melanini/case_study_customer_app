"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { SectionCard } from "@/components/ui/SectionCard";
import { useAppState } from "@/lib/providers/app-state";

const steps = [
  {
    title: "Welcome",
    body: "Hello. This setup takes about 3 minutes and gets your first useful value live quickly.",
    actions: ["Let's go"],
  },
  {
    title: "Home devices",
    body: "Connect your home devices to activate prevention. You can skip with no penalty.",
    actions: ["Connect top devices", "Skip for now"],
  },
  {
    title: "Your car",
    body: "Your vehicle from policy data is ready. Add app connection now or continue later.",
    actions: ["Connect car app", "Skip for now"],
  },
  {
    title: "Preferences",
    body: "Set appointment preferences so interventions match your life, not ours.",
    actions: ["Save morning preference", "Use defaults"],
  },
  {
    title: "Already yours",
    body: "You have 3 massage, 3 physio, and 3 financial wellbeing sessions available now. No expiry pressure.",
    actions: ["Finish onboarding"],
  },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const router = useRouter();
  const { completeOnboarding, profile } = useAppState();

  const current = steps[step];
  const lastStep = step === steps.length - 1;

  async function handleContinue() {
    if (!lastStep) {
      setStep((prev) => prev + 1);
      return;
    }

    await completeOnboarding();
    router.push("/home");
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center px-4 py-10 md:px-0">
      <SectionCard
        title={`Step ${step + 1} of ${steps.length} - ${current.title}`}
        subtitle={`Hello ${profile?.firstName ?? "there"}, ${current.body}`}
      >
        <div className="space-y-3">
          {current.actions.map((action) => (
            <button
              key={action}
              type="button"
              onClick={handleContinue}
              className="w-full rounded-lg bg-slate-900 px-4 py-3 text-sm font-medium text-amber-200"
            >
              {action}
            </button>
          ))}
          <Link href="/home" className="block text-center text-sm text-slate-600 underline">
            Skip onboarding and open app
          </Link>
        </div>
      </SectionCard>
    </div>
  );
}
