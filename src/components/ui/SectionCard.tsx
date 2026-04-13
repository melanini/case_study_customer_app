import type { ReactNode } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function SectionCard({
  title,
  subtitle,
  children,
  className,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Card className={cn("overflow-hidden shadow-sm transition-shadow hover:shadow-md", className)}>
      <CardHeader className="border-b border-border/60 bg-muted/20 pb-4">
        <CardTitle className="font-heading text-xl font-semibold tracking-tight">{title}</CardTitle>
        {subtitle ? <CardDescription className="text-base leading-relaxed">{subtitle}</CardDescription> : null}
      </CardHeader>
      <CardContent className="pt-6">{children}</CardContent>
    </Card>
  );
}
