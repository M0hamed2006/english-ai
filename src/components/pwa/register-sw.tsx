"use client";

import * as React from "react";

/**
 * Registers the service worker for PWA / offline support.
 * Only runs in production builds to avoid caching during development.
 */
export function ServiceWorkerRegister() {
  React.useEffect(() => {
    if (
      typeof window === "undefined" ||
      !("serviceWorker" in navigator) ||
      process.env.NODE_ENV !== "production"
    ) {
      return;
    }

    const register = () => {
      navigator.serviceWorker
        .register("/sw.js")
        .catch((err) => {
          // Silent fail — PWA is a progressive enhancement.
          console.warn("[EduSpeak] SW registration failed:", err);
        });
    };

    window.addEventListener("load", register);
    return () => window.removeEventListener("load", register);
  }, []);

  return null;
}
