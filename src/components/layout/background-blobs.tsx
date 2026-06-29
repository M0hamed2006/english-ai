"use client";

import * as React from "react";
import { motion } from "framer-motion";

/**
 * Decorative animated background — soft gradient blobs that give the
 * glassmorphism cards depth. Fixed position, pointer-events none.
 */
export function BackgroundBlobs() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <motion.div
        className="blob blob-emerald blob-animate w-[40rem] h-[40rem] -top-40 -left-40"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="blob blob-violet blob-animate w-[36rem] h-[36rem] top-1/3 -right-40"
        animate={{ x: [0, -50, 0], y: [0, 60, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
      <motion.div
        className="blob blob-emerald blob-animate w-[32rem] h-[32rem] -bottom-40 left-1/3"
        animate={{ x: [0, 40, 0], y: [0, -50, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut", delay: 4 }}
      />
    </div>
  );
}
