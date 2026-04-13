"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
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
    <div className="mx-auto flex min-h-svh w-full max-w-lg flex-col justify-center px-4 py-12 md:max-w-xl">
      <SectionCard
        title={`Step ${step + 1} of ${steps.length} · ${current.title}`}
        subtitle={`Hello ${profile?.firstName ?? "there"}. ${current.body}`}
      >
        <div className="flex flex-col gap-3">
          {current.actions.map((action) => (
            <Button key={action} type="button" size="lg" className="w-full rounded-xl" onClick={handleContinue}>
              {action}
            </Button>
          ))}
          <Button variant="link" className="text-muted-foreground" render={<Link href="/home" />}>
            Skip onboarding and open app
          </Button>
        </div>
      </SectionCard>
    </div>
  );
}
