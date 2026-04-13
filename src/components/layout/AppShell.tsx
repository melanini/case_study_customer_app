import type { ReactNode } from "react";

import { UnityAppChrome } from "@/components/layout/unity-app-chrome";
import { cn } from "@/lib/utils";

export function AppShell({
  title,
  intro,
  children,
  contentClassName,
}: {
  title: string;
  intro: string;
  children: ReactNode;
  /** Merged with default content width; use max-w-none for full-width layouts. */
  contentClassName?: string;
}) {
  return (
    <UnityAppChrome title={title} intro={intro}>
      <div className={cn("mx-auto flex w-full max-w-5xl flex-col gap-6", contentClassName)}>{children}</div>
    </UnityAppChrome>
  );
}
