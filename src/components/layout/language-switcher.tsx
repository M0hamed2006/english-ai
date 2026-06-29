"use client";

import * as React from "react";
import { Check, Globe, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { LOCALES, getLocaleMeta, type LocaleCode } from "@/lib/i18n/config";
import { useI18n } from "@/components/providers/i18n-provider";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({
  variant = "ghost",
  className,
}: {
  variant?: "ghost" | "outline";
  className?: string;
}) {
  const { locale, setLocale, t } = useI18n();
  const [query, setQuery] = React.useState("");
  const [open, setOpen] = React.useState(false);

  const current = getLocaleMeta(locale);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LOCALES;
    return LOCALES.filter(
      (l) =>
        l.label.toLowerCase().includes(q) ||
        l.englishLabel.toLowerCase().includes(q) ||
        l.code.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant={variant}
          className={cn("glass gap-2 rounded-full", className)}
          aria-label={t.a11y.selectLanguage}
        >
          <Globe className="h-4 w-4" />
          <span className="hidden sm:inline">{current.flag}</span>
          <span className="hidden md:inline truncate max-w-[120px]">
            {current.englishLabel}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72 p-0 glass-strong">
        <div className="p-2 border-b border-border/50">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={t.controls.searchLanguage}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-8 bg-background/50 border-0 focus-visible:ring-1"
            />
          </div>
        </div>
        <ScrollArea className="h-72">
          <div className="p-1">
            {filtered.map((l) => (
              <button
                key={l.code}
                onClick={() => {
                  setLocale(l.code as LocaleCode);
                  setOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors hover:bg-accent/60",
                  l.code === locale && "bg-primary/10 text-primary",
                )}
              >
                <span className="text-lg">{l.flag}</span>
                <div className="flex-1 text-left min-w-0">
                  <div className="font-medium truncate">{l.label}</div>
                  <div className="text-xs text-muted-foreground truncate">
                    {l.englishLabel}
                  </div>
                </div>
                {l.code === locale && <Check className="h-4 w-4 shrink-0" />}
                {l.dir === "rtl" && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-violet/20 text-violet">
                    RTL
                  </span>
                )}
              </button>
            ))}
            {filtered.length === 0 && (
              <div className="py-8 text-center text-sm text-muted-foreground">
                No languages found
              </div>
            )}
          </div>
        </ScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
