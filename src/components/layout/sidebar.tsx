"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  GraduationCap,
  Dumbbell,
  Bot,
  Languages,
  User,
  Award,
  Trophy,
  LayoutDashboard,
  Settings,
  Info,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/components/providers/i18n-provider";

type NavItem = {
  key: keyof ReturnType<typeof useI18n>["t"]["nav"];
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
};

const NAV_ITEMS: NavItem[] = [
  { key: "dashboard", href: "/#dashboard", icon: LayoutDashboard },
  { key: "learn", href: "/#learn", icon: GraduationCap },
  { key: "practice", href: "/#practice", icon: Dumbbell },
  { key: "aiTools", href: "/#ai-tools", icon: Bot },
  { key: "translate", href: "/#translate", icon: Languages },
  { key: "leaderboard", href: "/#leaderboard", icon: Trophy },
  { key: "certificates", href: "/#certificates", icon: Award },
  { key: "profile", href: "/#profile", icon: User },
];

const SECONDARY_ITEMS: NavItem[] = [
  { key: "settings", href: "/#settings", icon: Settings },
  { key: "about", href: "/#about", icon: Info },
];

export function Sidebar() {
  const { t } = useI18n();
  const pathname = usePathname();

  const isActive = (href: string) => {
    const hash = href.split("#")[1];
    if (typeof window !== "undefined" && window.location.hash === `#${hash}`) return true;
    return pathname === href;
  };

  return (
    <aside className="hidden lg:flex sticky top-24 h-[calc(100vh-7rem)] w-64 flex-col glass rounded-2xl p-4">
      <nav className="flex-1 flex flex-col gap-1">
        <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {t.nav.menu}
        </p>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.key}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                isActive(item.href)
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent/60",
              )}
            >
              <Icon className="h-4.5 w-4.5 shrink-0" />
              <span className="flex-1">{t.nav[item.key]}</span>
              {item.badge && (
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-violet/20 text-violet font-semibold">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}

        <div className="h-px bg-border my-3" />

        {SECONDARY_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.key}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/60 transition-colors"
            >
              <Icon className="h-4.5 w-4.5 shrink-0" />
              <span>{t.nav[item.key]}</span>
            </Link>
          );
        })}
      </nav>

      {/* Upsell card */}
      <div className="mt-4 p-4 rounded-xl brand-gradient text-white relative overflow-hidden">
        <div className="absolute inset-0 shimmer opacity-30" />
        <Sparkles className="h-6 w-6 mb-2 relative" />
        <p className="font-semibold text-sm relative">Go Premium</p>
        <p className="text-xs text-white/80 mt-1 relative">
          Unlock all AI tutors & unlimited certificates.
        </p>
        <button className="mt-3 w-full bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg py-1.5 text-xs font-semibold transition-colors relative">
          Upgrade
        </button>
      </div>
    </aside>
  );
}
