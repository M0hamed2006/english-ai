"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  BookOpen,
  Building2,
  UserRound,
  Flame,
  Target,
  TrendingUp,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/components/providers/i18n-provider";

const COACHES = [
  { icon: Briefcase,   key: "coach" },
  { icon: GraduationCap, key: "ielts" },
  { icon: BookOpen,    key: "toefl" },
  { icon: Building2,   key: "business" },
  { icon: UserRound,   key: "interview" },
  { icon: Flame,       key: "motivation" },
  { icon: Target,      key: "weakness" },
  { icon: TrendingUp,  key: "prediction" },
] as const;

export function AIShowcaseSection() {
  const { t } = useI18n();

  return (
    <section id="ai-tools" className="relative py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs font-medium mb-4"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span className="brand-gradient-text">22+ AI Tutors</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance"
          >
            {t.aiShowcase.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-base lg:text-lg text-muted-foreground text-balance"
          >
            {t.aiShowcase.subtitle}
          </motion.p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {COACHES.map((coach, i) => {
            const Icon = coach.icon;
            return (
              <motion.div
                key={coach.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: (i % 4) * 0.08 }}
                whileHover={{ y: -4 }}
                className="glass-card p-5 flex flex-col items-center text-center cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-3 group-hover:brand-gradient group-hover:text-white transition-all duration-300">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-sm font-medium leading-tight">
                  {t.aiShowcase[coach.key]}
                </span>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="glass font-semibold h-12 px-8 rounded-xl"
          >
            <Link href="/#ai-tools">
              {t.aiShowcase.explore}
              <ArrowRight className="ml-2 h-4 w-4 rtl-flip" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
