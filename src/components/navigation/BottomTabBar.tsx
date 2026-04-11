"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useAppState } from "@/lib/providers/app-state";

const tabs = [
  { href: "/home", label: "Home" },
  { href: "/my-home", label: "My Home" },
  { href: "/my-car", label: "My Car" },
  { href: "/yours-to-use", label: "Yours" },
  { href: "/my-unity", label: "My Unity" },
];

export function BottomTabBar() {
  const pathname = usePathname();
  const { profile } = useAppState();

  const visibleTabs = profile?.exchangeOptIn
    ? [...tabs.slice(0, 4), { href: "/exchange", label: "Exchange" }, tabs[4]]
    : tabs;

  return (
    <nav aria-label="Primary" className="sticky bottom-0 z-20 mt-6 border-t border-slate-200 bg-white/95 backdrop-blur">
      <ul className="mx-auto flex max-w-6xl items-center justify-around px-2 py-3 text-xs font-medium text-slate-600">
        {visibleTabs.map((tab) => {
          const active = pathname === tab.href || pathname.startsWith(`${tab.href}/`);
          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                className={`rounded-full px-3 py-1.5 transition ${
                  active ? "bg-slate-900 text-amber-200" : "hover:bg-slate-100"
                }`}
              >
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
