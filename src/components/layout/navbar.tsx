"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetHeader,
  SheetDescription,
} from "@/components/ui/sheet";
import { BrandWordmark } from "@/components/branding/brand-logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { useI18n } from "@/components/providers/i18n-provider";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { key: "home", href: "/" },
  { key: "learn", href: "/#learn" },
  { key: "practice", href: "/#practice" },
  { key: "aiTools", href: "/#ai-tools" },
  { key: "translate", href: "/#translate" },
  { key: "about", href: "/#about" },
] as const;

export function Navbar() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled ? "py-2" : "py-4",
      )}
    >
      <div className="container mx-auto px-4">
        <nav
          className={cn(
            "flex items-center justify-between gap-4 rounded-2xl px-4 sm:px-6 py-3 transition-all duration-300",
            scrolled ? "glass-strong shadow-lg" : "glass",
          )}
        >
          <Link href="/" className="flex items-center" aria-label={t.a11y.logo}>
            <BrandWordmark />
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                className="px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors"
              >
                {t.nav[link.key]}
              </Link>
            ))}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
            <div className="hidden sm:flex items-center gap-2 ml-1">
              <Button variant="ghost" size="sm" asChild className="hidden md:inline-flex">
                <Link href="/#auth">{t.nav.login}</Link>
              </Button>
              <Button
                size="sm"
                asChild
                className="brand-gradient text-white font-semibold shadow-md hover:shadow-lg hover:shadow-primary/30 transition-shadow"
              >
                <Link href="/#auth">
                  <Sparkles className="mr-1.5 h-4 w-4" />
                  {t.nav.signup}
                </Link>
              </Button>
            </div>

            {/* Mobile menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden glass rounded-full"
                  aria-label={t.a11y.toggleMenu}
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 glass-strong border-l-0">
                <SheetHeader className="mb-4">
                  <SheetTitle className="flex items-center">
                    <BrandWordmark />
                  </SheetTitle>
                  <SheetDescription className="sr-only">
                    {t.a11y.toggleMenu}
                  </SheetDescription>
                </SheetHeader>
                <div className="flex flex-col gap-1">
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.key}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="px-4 py-3 rounded-lg text-sm font-medium hover:bg-accent/60 transition-colors"
                    >
                      {t.nav[link.key]}
                    </Link>
                  ))}
                  <div className="h-px bg-border my-3" />
                  <Button asChild className="brand-gradient text-white">
                    <Link href="/#auth" onClick={() => setMobileOpen(false)}>
                      <Sparkles className="mr-1.5 h-4 w-4" />
                      {t.nav.signup}
                    </Link>
                  </Button>
                  <Button variant="outline" asChild className="mt-2">
                    <Link href="/#auth" onClick={() => setMobileOpen(false)}>
                      {t.nav.login}
                    </Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </div>
    </header>
  );
}
