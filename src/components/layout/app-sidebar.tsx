"use client";

import type { ComponentType } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Car, Gift, Home, LayoutDashboard, LineChart, Settings, Share2, Sparkles, UserRound } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useAppState } from "@/lib/providers/app-state";
import { cn } from "@/lib/utils";

type NavItem = {
  href: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  /** When true, active if pathname starts with href */
  prefix?: boolean;
};

const mainNav: NavItem[] = [
  { href: "/home", label: "Overview Dashboard", icon: LayoutDashboard, prefix: true },
  { href: "/my-home", label: "My Home", icon: Home },
  { href: "/my-car", label: "My Car", icon: Car },
  { href: "/yours-to-use", label: "Yours to use", icon: Gift },
  { href: "/my-unity", label: "My Unity", icon: UserRound },
];

const settingsNav: NavItem[] = [
  { href: "/settings", label: "Settings", icon: Settings, prefix: true },
  { href: "/", label: "Landing page", icon: Sparkles },
  { href: "/financial-tool", label: "Financial tool", icon: LineChart, prefix: true },
];

function isActivePath(pathname: string, item: NavItem) {
  if (item.href === "/home" && pathname.startsWith("/situations")) {
    return true;
  }
  if (item.prefix) {
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  }
  return pathname === item.href;
}

export function AppSidebar() {
  const pathname = usePathname();
  const { profile } = useAppState();

  const primaryItems: NavItem[] = [
    ...mainNav.slice(0, 4),
    ...(profile?.exchangeOptIn
      ? [{ href: "/exchange", label: "The Exchange", icon: Share2 } satisfies NavItem]
      : []),
    mainNav[4],
  ];

  return (
    <Sidebar collapsible="icon" variant="inset">
      <SidebarHeader className="gap-3 border-b border-sidebar-border/60 px-3 py-4">
        <div className="flex items-center gap-2 rounded-lg bg-sidebar-accent/50 px-2 py-2">
          <div className="flex size-9 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground font-heading text-sm font-semibold">
            U
          </div>
          <div className="grid min-w-0 flex-1 leading-tight group-data-[collapsible=icon]:hidden">
            <span className="truncate font-heading text-sm font-semibold tracking-tight">Unity</span>
            <span className="truncate text-xs text-sidebar-foreground/70">Handled It</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="gap-0">
        <ScrollArea className="h-[calc(100svh-8.5rem)]">
          <SidebarGroup className="px-2 py-3">
            <SidebarGroupLabel className="text-[0.65rem] uppercase tracking-widest text-sidebar-foreground/55">
              Navigate
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {primaryItems.map((item) => {
                  const Icon = item.icon;
                  const active = isActivePath(pathname, item);
                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        isActive={active}
                        tooltip={item.label}
                        render={<Link href={item.href} />}
                      >
                        <Icon className={cn(active && "text-sidebar-primary")} />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarSeparator className="mx-2 bg-sidebar-border/60" />
          <SidebarGroup className="px-2 py-3">
            <SidebarGroupLabel className="text-[0.65rem] uppercase tracking-widest text-sidebar-foreground/55">
              Settings
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {settingsNav.map((item) => {
                  const Icon = item.icon;
                  const active = isActivePath(pathname, item);
                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        isActive={active}
                        tooltip={item.label}
                        render={<Link href={item.href} />}
                      >
                        <Icon />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </ScrollArea>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border/60 p-3 text-xs text-sidebar-foreground/60 group-data-[collapsible=icon]:hidden">
        <p className="leading-relaxed">Ctrl/⌘ + B toggles the rail.</p>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
