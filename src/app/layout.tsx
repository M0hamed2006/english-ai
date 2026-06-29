import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Cairo } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AppProviders } from "@/components/providers/app-providers";
import { SplashScreen } from "@/components/layout/splash-screen";
import { AppShell } from "@/components/layout/app-shell";
import { ServiceWorkerRegister } from "@/components/pwa/register-sw";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "EduSpeak AI — Master English with AI",
  description:
    "The most advanced AI-powered English learning platform. Personalized AI tutors, real-time pronunciation feedback, immersive lessons, and a premium gamified experience. Developed by Mohamed Ragab Abdel Moneim.",
  keywords: [
    "English learning",
    "AI English teacher",
    "learn English online",
    "pronunciation",
    "IELTS",
    "TOEFL",
    "CEFR",
    "language learning",
    "EduSpeak",
  ],
  authors: [{ name: "Mohamed Ragab Abdel Moneim" }],
  creator: "Mohamed Ragab Abdel Moneim",
  publisher: "Mohamed Ragab Abdel Moneim",
  applicationName: "EduSpeak AI",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "EduSpeak AI",
  },
  openGraph: {
    title: "EduSpeak AI — Master English with AI",
    description:
      "Personalized AI tutors, real-time feedback, immersive lessons, and a premium gamified experience. Developed by Mohamed Ragab Abdel Moneim.",
    siteName: "EduSpeak AI",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "EduSpeak AI — Master English with AI",
    description: "The most advanced AI-powered English learning platform.",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#10b981" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${cairo.variable} antialiased bg-background text-foreground`}
      >
        <AppProviders>
          <SplashScreen />
          <AppShell>{children}</AppShell>
        </AppProviders>
        <Toaster />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
