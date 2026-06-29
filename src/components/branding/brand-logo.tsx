"use client";

import { cn } from "@/lib/utils";

/**
 * EduSpeak AI brand logo — an abstract "speech + spark" mark
 * rendered as inline SVG so it scales crisply and inherits theme colors.
 * Developer: Mohamed Ragab Abdel Moneim
 */
export function BrandLogo({
  className,
  size = 32,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="eduspeak-grad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="oklch(0.72 0.18 162)" />
          <stop offset="1" stopColor="oklch(0.65 0.22 295)" />
        </linearGradient>
      </defs>
      {/* Rounded glass tile */}
      <rect x="2" y="2" width="44" height="44" rx="12" fill="url(#eduspeak-grad)" fillOpacity="0.15" />
      <rect x="2" y="2" width="44" height="44" rx="12" stroke="url(#eduspeak-grad)" strokeWidth="1.5" />
      {/* Speech bubble */}
      <path
        d="M14 16.5C14 15.1193 15.1193 14 16.5 14H31.5C32.8807 14 34 15.1193 34 16.5V25.5C34 26.8807 32.8807 28 31.5 28H22L17 33V28H16.5C15.1193 28 14 26.8807 14 25.5V16.5Z"
        fill="url(#eduspeak-grad)"
      />
      {/* Spark / star */}
      <path
        d="M28.5 18.2L29.4 20.5L31.7 21.4L29.4 22.3L28.5 24.6L27.6 22.3L25.3 21.4L27.6 20.5L28.5 18.2Z"
        fill="white"
        fillOpacity="0.95"
      />
      <circle cx="20" cy="21" r="1.4" fill="white" fillOpacity="0.9" />
      <circle cx="24" cy="21" r="1.4" fill="white" fillOpacity="0.7" />
    </svg>
  );
}

export function BrandWordmark({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <BrandLogo size={32} />
      <div className="flex flex-col leading-none">
        <span className="font-bold text-base tracking-tight">
          EduSpeak <span className="brand-gradient-text">AI</span>
        </span>
      </div>
    </div>
  );
}
