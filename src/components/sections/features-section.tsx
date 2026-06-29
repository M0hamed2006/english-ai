"use client";

import { motion } from "framer-motion";
import {
  Bot,
  MessagesSquare,
  SpellCheck2,
  Mic,
  BookOpen,
  PenLine,
  CalendarCheck,
  Award,
  Languages,
  Trophy,
} from "lucide-react";
import { useI18n } from "@/components/providers/i18n-provider";

const FEATURES = [
  { icon: Bot,            key: "aiTeacher" },
  { icon: MessagesSquare, key: "conversation" },
  { icon: SpellCheck2,    key: "grammar" },
  { icon: Mic,            key: "pronunciation" },
  { icon: BookOpen,       key: "vocabulary" },
  { icon: PenLine,        key: "writing" },
  { icon: CalendarCheck,  key: "studyPlan" },
  { icon: Award,          key: "certificates" },
  { icon: Languages,      key: "translation" },
  { icon: Trophy,         key: "gamification" },
] as const;

export function FeaturesSection() {
  const { t } = useI18n();

  return (
    <section id="features" className="relative py-20 lg:py-28">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance"
          >
            {t.features.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-base lg:text-lg text-muted-foreground text-balance"
          >
            {t.features.subtitle}
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            const data = t.features[feature.key];
            return (
              <motion.div
                key={feature.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 5) * 0.08 }}
                className="glass-card p-6 group"
              >
                <div className="w-12 h-12 rounded-xl brand-gradient flex items-center justify-center mb-4 shadow-md shadow-primary/20 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-base mb-2">{data.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {data.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
