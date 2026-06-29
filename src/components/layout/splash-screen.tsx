"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BrandLogo } from "@/components/branding/brand-logo";
import { useI18n } from "@/components/providers/i18n-provider";

/**
 * Splash screen shown on first load. Fades out after mount + small delay.
 * Displays the developer name per spec.
 */
export function SplashScreen() {
  const { t } = useI18n();
  const [show, setShow] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => setShow(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
        >
          {/* Animated blobs */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="blob blob-emerald blob-animate w-96 h-96 -top-20 -left-20" />
            <div className="blob blob-violet blob-animate w-96 h-96 -bottom-20 -right-20" style={{ animationDelay: "4s" }} />
          </div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <BrandLogo size={88} />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-6 text-3xl font-bold tracking-tight"
            >
              EduSpeak <span className="brand-gradient-text">AI</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-2 text-sm text-muted-foreground"
            >
              {t.splash.loading}
            </motion.p>

            {/* Loading bar */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="mt-6 h-1 rounded-full brand-gradient max-w-[200px]"
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="mt-6 text-xs text-muted-foreground font-medium"
            >
              {t.app.developedBy}
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
