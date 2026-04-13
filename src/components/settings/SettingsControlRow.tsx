import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function SettingsControlRow({
  title,
  description,
  action,
  className,
}: {
  title: string;
  description?: string;
  action: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 border-b border-border/60 py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <div className="min-w-0 space-y-1 pr-2">
        <p className="text-sm font-medium text-foreground">{title}</p>
        {description ? <p className="text-sm leading-relaxed text-muted-foreground">{description}</p> : null}
      </div>
      <div className="flex shrink-0 items-center justify-start sm:justify-end">{action}</div>
    </div>
  );
}
