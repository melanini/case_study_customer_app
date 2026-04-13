import type { Metadata } from "next";

import { UnityLandingPage } from "@/components/landing/UnityLandingPage";

export const metadata: Metadata = {
  title: "Unity — Handled It",
  description:
    'Strategic concept landing for Unity Assurance — proactive insurance that "handles it" before customers have to.',
};

export default function Page() {
  return <UnityLandingPage />;
}
