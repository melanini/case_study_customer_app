"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Car, Gift, Home, LayoutDashboard, Share2, UserRound } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { useAppState } from "@/lib/providers/app-state";
import { cn } from "@/lib/utils";

const tabs = [
  { href: "/home", label: "Overview Dashboard", icon: LayoutDashboard },
  { href: "/my-home", label: "My Home", icon: Home },
  { href: "/my-car", label: "Car", icon: Car },
  { href: "/yours-to-use", label: "Yours", icon: Gift },
  { href: "/my-unity", label: "Unity", icon: UserRound },
] as const;

export function BottomTabBar() {
  const pathname = usePathname();
  const { profile } = useAppState();

  const visibleTabs = profile?.exchangeOptIn
    ? [
        ...tabs.slice(0, 4),
        { href: "/exchange" as const, label: "Exchange", icon: Share2 },
        tabs[4],
      ]
    : tabs;

  return (
    <nav
      aria-label="Primary mobile"
      className="fixed inset-x-0 bottom-0 z-30 border-t bg-card/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgba(15,31,61,0.08)] backdrop-blur-md md:hidden"
    >
      <ul className="mx-auto flex max-w-lg items-stretch justify-around gap-0.5 px-1 py-2">
        {visibleTabs.map((tab) => {
          const active =
            pathname === tab.href ||
            (tab.href === "/home" && pathname.startsWith("/situations")) ||
            pathname.startsWith(`${tab.href}/`);
          const Icon = tab.icon;
          return (
            <li key={tab.href} className="flex min-w-0 flex-1 justify-center">
              <Link
                href={tab.href}
                className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }),
                  "h-auto min-w-0 flex-1 flex-col gap-0.5 rounded-xl py-2 text-[0.65rem] font-medium whitespace-normal",
                  active && "bg-primary/10 text-primary hover:bg-primary/15",
                )}
              >
                <Icon className={cn("size-5 shrink-0", active && "text-primary")} />
                <span className="line-clamp-2 max-w-full text-center text-[0.58rem] leading-tight">{tab.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
