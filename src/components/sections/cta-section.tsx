"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/components/providers/i18n-provider";

export function CTASection() {
  const { t } = useI18n();

  return (
    <section id="auth" className="relative py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative max-w-4xl mx-auto rounded-3xl overflow-hidden"
        >
          {/* Gradient background */}
          <div className="absolute inset-0 brand-gradient" />
          {/* Shimmer overlay */}
          <div className="absolute inset-0 shimmer opacity-20" />
          {/* Dark overlay for contrast */}
          <div className="absolute inset-0 bg-black/10" />

          <div className="relative px-6 py-16 lg:px-16 lg:py-20 text-center text-white">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance"
            >
              {t.cta.title}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-4 text-base lg:text-lg text-white/90 max-w-xl mx-auto text-balance"
            >
              {t.cta.subtitle}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button
                asChild
                size="lg"
                className="bg-white text-primary hover:bg-white/90 font-semibold text-base h-12 px-8 rounded-xl shadow-xl"
              >
                <Link href="/#auth">
                  <Sparkles className="mr-2 h-5 w-5" />
                  {t.cta.button}
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-white/10 border-white/30 text-white hover:bg-white/20 font-semibold text-base h-12 px-8 rounded-xl backdrop-blur-sm"
              >
                <Link href="/#features">
                  <Play className="mr-2 h-4 w-4" />
                  {t.cta.secondary}
                </Link>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
