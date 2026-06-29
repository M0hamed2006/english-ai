/**
 * EduSpeak AI — English Dictionary (Master Template)
 * All other locales must implement this exact key structure.
 * Developer: Mohamed Ragab Abdel Moneim
 */

export const en = {
  // App identity
  app: {
    name: "EduSpeak AI",
    tagline: "Master English with AI",
    description: "The most advanced AI-powered English learning platform. Learn, practice, and master English with personalized AI tutoring, real-time feedback, and a premium learning experience.",
    developer: "Mohamed Ragab Abdel Moneim",
    developedBy: "Developed by Mohamed Ragab Abdel Moneim",
  },

  // Splash screen
  splash: {
    loading: "Loading your learning experience…",
    initializing: "Initializing AI tutors…",
    welcome: "Welcome",
  },

  // Navigation
  nav: {
    home: "Home",
    learn: "Learn",
    practice: "Practice",
    aiTools: "AI Tools",
    translate: "Translate",
    profile: "Profile",
    certificates: "Certificates",
    leaderboard: "Leaderboard",
    admin: "Admin",
    about: "About",
    settings: "Settings",
    login: "Log In",
    signup: "Sign Up",
    logout: "Log Out",
    dashboard: "Dashboard",
    menu: "Menu",
    close: "Close",
  },

  // Theme & language controls
  controls: {
    theme: "Theme",
    light: "Light",
    dark: "Dark",
    system: "System",
    language: "Language",
    selectLanguage: "Select Language",
    searchLanguage: "Search languages…",
  },

  // Hero / landing
  hero: {
    badge: "Powered by Advanced AI",
    title: "Learn English the Smart Way",
    titleHighlight: "with AI",
    subtitle: "Personalized AI tutors, real-time pronunciation feedback, immersive lessons, and a premium gamified experience — all in one platform.",
    ctaStart: "Start Learning Free",
    ctaExplore: "Explore Features",
    stat1Value: "27+",
    stat1Label: "Languages",
    stat2Value: "6",
    stat2Label: "CEFR Levels (A1–C2)",
    stat3Value: "22+",
    stat3Label: "AI Tutors",
    stat4Value: "∞",
    stat4Label: "Lessons",
  },

  // Features section
  features: {
    title: "Everything You Need to Master English",
    subtitle: "A complete ecosystem combining the best of Duolingo, ELSA, ChatGPT, and Grammarly — powered by AI.",
    aiTeacher: {
      title: "AI English Teacher",
      desc: "Personalized 1-on-1 tutoring that adapts to your level and goals.",
    },
    conversation: {
      title: "AI Conversation Partner",
      desc: "Practice speaking with an AI that responds naturally in any scenario.",
    },
    grammar: {
      title: "AI Grammar Correction",
      desc: "Instant, context-aware grammar fixes with detailed explanations.",
    },
    pronunciation: {
      title: "AI Pronunciation Analysis",
      desc: "Speak and get precise feedback on every sound, stress, and intonation.",
    },
    vocabulary: {
      title: "AI Vocabulary Coach",
      desc: "Learn the right words at the right time with spaced repetition.",
    },
    writing: {
      title: "AI Writing Evaluation",
      desc: "Submit essays and get scored feedback like IELTS examiners give.",
    },
    studyPlan: {
      title: "AI Personalized Study Plan",
      desc: "A dynamic plan that evolves with your progress and schedule.",
    },
    certificates: {
      title: "Verified Certificates",
      desc: "Earn beautiful certificates with QR verification after each level.",
    },
    translation: {
      title: "Universal Translation",
      desc: "Translate text, voice, images, PDFs, and conversations instantly.",
    },
    gamification: {
      title: "Gamified Learning",
      desc: "XP, coins, streaks, leaderboards, and season passes keep you hooked.",
    },
  },

  // Levels section
  levels: {
    title: "Your Journey from Beginner to Mastery",
    subtitle: "Six CEFR-aligned levels, each with vocabulary, grammar, reading, writing, speaking, listening, pronunciation, and exams.",
    a1: { name: "A1 — Beginner",     desc: "Greet, introduce yourself, and handle simple daily situations." },
    a2: { name: "A2 — Elementary",   desc: "Communicate in routine tasks and describe your background." },
    b1: { name: "B1 — Intermediate", desc: "Deal with most travel situations and discuss familiar topics." },
    b2: { name: "B2 — Upper-Intermediate", desc: "Interact fluently and explain complex viewpoints." },
    c1: { name: "C1 — Advanced",     desc: "Use language flexibly for social, academic, and professional goals." },
    c2: { name: "C2 — Proficiency",  desc: "Understand virtually everything and express yourself precisely." },
    locked: "Locked",
    unlockHint: "Complete the previous level to unlock",
    start: "Start",
    continue: "Continue",
  },

  // AI showcase
  aiShowcase: {
    title: "Meet Your AI Learning Team",
    subtitle: "22+ specialized AI tutors working together to accelerate your progress.",
    coach: "Career English Coach",
    ielts: "IELTS Coach",
    toefl: "TOEFL Coach",
    business: "Business English Coach",
    interview: "Interview Simulator",
    motivation: "Motivation Coach",
    weakness: "Weakness Detection",
    prediction: "Progress Prediction",
    explore: "Explore all AI tools",
  },

  // CTA section
  cta: {
    title: "Ready to Transform Your English?",
    subtitle: "Join thousands of learners mastering English with AI. Free to start — no credit card required.",
    button: "Create Free Account",
    secondary: "Watch Demo",
  },

  // Footer
  footer: {
    tagline: "The most advanced AI-powered English learning platform.",
    product: "Product",
    resources: "Resources",
    company: "Company",
    about: "About",
    blog: "Blog",
    careers: "Careers",
    help: "Help Center",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    contact: "Contact",
    rights: "All rights reserved.",
    madeWith: "Made with passion for language learners worldwide.",
    version: "Version",
  },

  // Common UI
  common: {
    loading: "Loading…",
    error: "Something went wrong",
    retry: "Retry",
    cancel: "Cancel",
    save: "Save",
    delete: "Delete",
    edit: "Edit",
    confirm: "Confirm",
    next: "Next",
    previous: "Previous",
    back: "Back",
    skip: "Skip",
    finish: "Finish",
    search: "Search",
    filter: "Filter",
    sort: "Sort",
    all: "All",
    none: "None",
    yes: "Yes",
    no: "No",
    new: "New",
    popular: "Popular",
    recommended: "Recommended",
    premium: "Premium",
    free: "Free",
  },

  // Accessibility
  a11y: {
    toggleMenu: "Toggle menu",
    toggleTheme: "Toggle theme",
    selectLanguage: "Select language",
    logo: "EduSpeak AI logo",
    skipToContent: "Skip to main content",
  },
};

/**
 * Widen literal types so non-English dictionaries satisfy `Dictionary`
 * without per-string-literal mismatches. Strings become `string`,
 * readonly arrays become mutable arrays, objects recurse.
 */
type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends readonly (infer U)[]
        ? Widen<U>[]
        : T extends object
          ? { [K in keyof T]: Widen<T[K]> }
          : T;

export type Dictionary = Widen<typeof en>;
