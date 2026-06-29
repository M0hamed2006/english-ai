"use client";

import Link from "next/link";
import { Github, Heart, Twitter, Linkedin } from "lucide-react";
import { BrandLogo } from "@/components/branding/brand-logo";
import { useI18n } from "@/components/providers/i18n-provider";

const APP_VERSION = "1.0.0-phase0";

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="mt-auto relative border-t border-border/40 glass">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-3">
              <BrandLogo size={28} />
              <span className="font-bold text-base">
                EduSpeak <span className="brand-gradient-text">AI</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              {t.footer.tagline}
            </p>
            <div className="flex items-center gap-2 mt-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-accent/60 transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-accent/60 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-accent/60 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Product */}
          <nav className="flex flex-col gap-2">
            <h3 className="font-semibold text-sm mb-1">{t.footer.product}</h3>
            <Link href="/#learn" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t.nav.learn}</Link>
            <Link href="/#practice" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t.nav.practice}</Link>
            <Link href="/#ai-tools" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t.nav.aiTools}</Link>
            <Link href="/#translate" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t.nav.translate}</Link>
          </nav>

          {/* Resources */}
          <nav className="flex flex-col gap-2">
            <h3 className="font-semibold text-sm mb-1">{t.footer.resources}</h3>
            <Link href="/#help" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t.footer.help}</Link>
            <Link href="/#blog" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t.footer.blog}</Link>
            <Link href="/#certificates" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t.nav.certificates}</Link>
            <Link href="/#leaderboard" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t.nav.leaderboard}</Link>
          </nav>

          {/* Company */}
          <nav className="flex flex-col gap-2">
            <h3 className="font-semibold text-sm mb-1">{t.footer.company}</h3>
            <Link href="/#about" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t.nav.about}</Link>
            <Link href="/#privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t.footer.privacy}</Link>
            <Link href="/#terms" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t.footer.terms}</Link>
            <Link href="/#contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t.footer.contact}</Link>
          </nav>
        </div>

        {/* Developer credit + copyright */}
        <div className="mt-10 pt-6 border-t border-border/40 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-start">
          <p className="text-sm text-muted-foreground flex items-center gap-1.5 flex-wrap justify-center">
            © {new Date().getFullYear()} EduSpeak AI. {t.footer.rights}
            <span className="mx-1 hidden sm:inline">·</span>
            <span className="inline-flex items-center gap-1">
              {t.footer.madeWith} <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
            </span>
          </p>
          <div className="flex items-center gap-2 flex-wrap justify-center">
            <span className="text-sm font-medium brand-gradient-text">
              {t.app.developedBy}
            </span>
            <span className="text-xs text-muted-foreground px-2 py-0.5 rounded-full glass">
              {t.footer.version} {APP_VERSION}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
