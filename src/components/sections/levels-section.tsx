"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Lock, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/components/providers/i18n-provider";
import { cn } from "@/lib/utils";

const LEVELS = ["a1", "a2", "b1", "b2", "c1", "c2"] as const;

const LEVEL_ACCENTS: Record<string, { from: string; to: string; ring: string }> = {
  a1: { from: "from-emerald-400", to: "to-teal-500", ring: "ring-emerald-400/40" },
  a2: { from: "from-teal-400", to: "to-cyan-500", ring: "ring-teal-400/40" },
  b1: { from: "from-cyan-400", to: "to-sky-500", ring: "ring-cyan-400/40" },
  b2: { from: "from-violet-400", to: "to-purple-500", ring: "ring-violet-400/40" },
  c1: { from: "from-purple-400", to: "to-fuchsia-500", ring: "ring-purple-400/40" },
  c2: { from: "from-fuchsia-400", to: "to-rose-500", ring: "ring-fuchsia-400/40" },
};

export function LevelsSection() {
  const { t } = useI18n();

  return (
    <section id="learn" className="relative py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance"
          >
            {t.levels.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-base lg:text-lg text-muted-foreground text-balance"
          >
            {t.levels.subtitle}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {LEVELS.map((levelKey, i) => {
            const level = t.levels[levelKey];
            const accent = LEVEL_ACCENTS[levelKey];
            const locked = i > 0; // A1 unlocked, rest locked (demo)

            return (
              <motion.div
                key={levelKey}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={cn(
                  "glass-card p-6 relative overflow-hidden ring-1",
                  accent.ring,
                  locked && "opacity-75",
                )}
              >
                {/* Gradient bar */}
                <div
                  className={cn(
                    "absolute top-0 inset-x-0 h-1 bg-gradient-to-r",
                    accent.from,
                    accent.to,
                  )}
                />

                {locked && (
                  <div className="absolute top-4 right-4 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-muted/80 text-xs font-medium text-muted-foreground">
                    <Lock className="h-3 w-3" />
                    {t.levels.locked}
                  </div>
                )}

                <div className="flex items-baseline gap-2 mb-3 mt-2">
                  <span
                    className={cn(
                      "text-5xl font-black bg-gradient-to-br bg-clip-text text-transparent",
                      accent.from,
                      accent.to,
                    )}
                  >
                    {levelKey.toUpperCase()}
                  </span>
                </div>

                <h3 className="font-semibold text-lg mb-2">{level.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {level.desc}
                </p>

                {/* Skills checklist */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {["Vocab", "Grammar", "Reading", "Writing", "Speaking", "Listening"].map(
                    (skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-md bg-accent/50 text-accent-foreground"
                      >
                        <Check className="h-2.5 w-2.5" />
                        {skill}
                      </span>
                    ),
                  )}
                </div>

                <Button
                  asChild
                  variant={locked ? "outline" : "default"}
                  className={cn(
                    "w-full",
                    !locked && "brand-gradient text-white",
                  )}
                  disabled={locked}
                >
                  <Link href={locked ? "#" : "/#learn"}>
                    {locked ? t.levels.locked : i === 0 ? t.levels.start : t.levels.continue}
                    {!locked && <ArrowRight className="ml-2 h-4 w-4 rtl-flip" />}
                  </Link>
                </Button>

                {locked && (
                  <p className="mt-2 text-center text-xs text-muted-foreground">
                    {t.levels.unlockHint}
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
