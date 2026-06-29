import type { Dictionary } from "./en";

/**
 * EduSpeak AI — Hebrew Dictionary (עברית) — RTL
 * Developer: Mohamed Ragab Abdel Moneim
 */
export const he: Dictionary = {
  app: {
    name: "EduSpeak AI",
    tagline: "לשלוט באנגלית עם AI",
    description: "פלטפורמת למידת האנגלית המתקדמת ביותר המופעלת על ידי AI. למדו, התאמנו ושלטו באנגלית עם חונכות AI מותאמת אישית, משוב בזמן אמת וחווית למידה פרימיום.",
    developer: "Mohamed Ragab Abdel Moneim",
    developedBy: "פותח על ידי Mohamed Ragab Abdel Moneim",
  },

  splash: {
    loading: "טוען את חווית הלמידה שלך…",
    initializing: "מאתחל מורי AI…",
    welcome: "ברוכים הבאים",
  },

  nav: {
    home: "בית",
    learn: "למד",
    practice: "תרגול",
    aiTools: "כלי AI",
    translate: "תרגום",
    profile: "פרופיל",
    certificates: "תעודות",
    leaderboard: "טבלת מובילים",
    admin: "ניהול",
    about: "אודות",
    settings: "הגדרות",
    login: "התחבר",
    signup: "הרשמה",
    logout: "התנתק",
    dashboard: "לוח בקרה",
    menu: "תפריט",
    close: "סגור",
  },

  controls: {
    theme: "ערכת נושא",
    light: "בהיר",
    dark: "כהה",
    system: "מערכת",
    language: "שפה",
    selectLanguage: "בחר שפה",
    searchLanguage: "חיפוש שפות…",
  },

  hero: {
    badge: "מופעל על ידי AI מתקדם",
    title: "למד אנגלית בדרך החכמה",
    titleHighlight: "עם AI",
    subtitle: "מורי AI מותאמים אישית, משוב הגייה בזמן אמת, שיעורים סוחפים וחוויה משחקית פרימיום — הכל בפלטפורמה אחת.",
    ctaStart: "התחל ללמוד בחינם",
    ctaExplore: "גלה תכונות",
    stat1Value: "27+",
    stat1Label: "שפות",
    stat2Value: "6",
    stat2Label: "רמות CEFR (A1–C2)",
    stat3Value: "22+",
    stat3Label: "מורי AI",
    stat4Value: "∞",
    stat4Label: "שיעורים",
  },

  features: {
    title: "כל מה שצריך כדי לשלוט באנגלית",
    subtitle: "מערכת אקולוגית מלאה המשלבת את המיטב של Duolingo, ELSA, ChatGPT ו-Grammarly — מופעלת על ידי AI.",
    aiTeacher: {
      title: "מורה אנגלית AI",
      desc: "חונכות אישית 1-על-1 המתאימה לרמה ולמטרות שלך.",
    },
    conversation: {
      title: "שותף שיחה AI",
      desc: "תתרגל דיבור עם AI שמגיב באופן טבעי בכל תרחיש.",
    },
    grammar: {
      title: "תיקון דקדוק AI",
      desc: "תיקוני דקדוק מיידיים מבוססי הקשר עם הסברים מפורטים.",
    },
    pronunciation: {
      title: "ניתוח הגיית AI",
      desc: "דבר וקבל משוב מדויק על כל צליל, הטעמה ואינטונציה.",
    },
    vocabulary: {
      title: "מאמן אוצר מילים AI",
      desc: "למד את המילים הנכונות בזמן הנכון באמצעות חזרה מרווחת.",
    },
    writing: {
      title: "הערכת כתיבה AI",
      desc: "הגש חיבורים וקבל משוב מדורג כמו מבוחני IELTS.",
    },
    studyPlan: {
      title: "תוכנית לימודים מותאמת אישית AI",
      desc: "תוכנית דינמית שמתפתחת עם ההתקדמות ולוח הזמנים שלך.",
    },
    certificates: {
      title: "תעודות מאומתות",
      desc: "צבור תעודות יפות עם אימות QR אחרי כל רמה.",
    },
    translation: {
      title: "תרגום אוניברסלי",
      desc: "תרגם מיד טקסט, קול, תמונות, PDF ושיחות.",
    },
    gamification: {
      title: "למידה משחקית",
      desc: "XP, מטבעות, רצפים, טבלאות מובילים וכרטיסי עונה שומרים על המוטיבציה.",
    },
  },

  levels: {
    title: "המסע שלך ממתחיל לשליטה",
    subtitle: "שש רמות מיושרות CEFR, כל אחת עם אוצר מילים, דקדוק, קריאה, כתיבה, דיבור, האזנה, הגייה ומבחנים.",
    a1: { name: "A1 — מתחיל", desc: "ברכות, הצגה עצמית וטיפול במצבים יומיומיים פשוטים." },
    a2: { name: "A2 — יסודי", desc: "תקשורת במשימות שגרתיות ותיאור הרקע שלך." },
    b1: { name: "B1 — בינוני", desc: "התמודדות עם רוב מצבי הנסיעה ודיון בנושאים מוכרים." },
    b2: { name: "B2 — בינוני-גבוה", desc: "אינטראקציה שוטפת והסברת נקודות מבט מורכבות." },
    c1: { name: "C1 — מתקדם", desc: "שימוש גמיש בשפה למטרות חברתיות, אקדמיות ומקצועיות." },
    c2: { name: "C2 — שליטה", desc: "הבנה כמעט של הכל וביטוי עצמי מדויק." },
    locked: "נעול",
    unlockHint: "השלם את הרמה הקודמת כדי לפתוח",
    start: "התחל",
    continue: "המשך",
  },

  aiShowcase: {
    title: "הכר את צוות הלמידה AI שלך",
    subtitle: "מעל 22 מורי AI מומחים עובדים יחד כדי לזרז את ההתקדמות שלך.",
    coach: "מאמן אנגלית לקריירה",
    ielts: "מאמן IELTS",
    toefl: "מאמן TOEFL",
    business: "מאמן אנגלית עסקית",
    interview: "סימולטור ראיונות",
    motivation: "מאמן מוטיבציה",
    weakness: "זיהוי חולשות",
    prediction: "חיזוי התקדמות",
    explore: "גלה את כל כלי ה-AI",
  },

  cta: {
    title: "מוכן לשנות את האנגלית שלך?",
    subtitle: "הצטרף לאלפי לומדים ששולטים באנגלית עם AI. התחלה בחינם — ללא צורך בכרטיס אשראי.",
    button: "צור חשבון בחינם",
    secondary: "צפה בהדגמה",
  },

  footer: {
    tagline: "פלטפורמת למידת האנגלית המתקדמת ביותר המופעלת על ידי AI.",
    product: "מוצר",
    resources: "משאבים",
    company: "חברה",
    about: "אודות",
    blog: "בלוג",
    careers: "קריירה",
    help: "מרכז עזרה",
    privacy: "מדיניות פרטיות",
    terms: "תנאי שימוש",
    contact: "צור קשר",
    rights: "כל הזכויות שמורות.",
    madeWith: "נוצר באהבה ללומדי שפות בכל העולם.",
    version: "גרסה",
  },

  common: {
    loading: "טוען…",
    error: "משהו השתבש",
    retry: "נסה שוב",
    cancel: "ביטול",
    save: "שמירה",
    delete: "מחיקה",
    edit: "עריכה",
    confirm: "אישור",
    next: "הבא",
    previous: "הקודם",
    back: "חזרה",
    skip: "דלג",
    finish: "סיום",
    search: "חיפוש",
    filter: "סינון",
    sort: "מיון",
    all: "הכל",
    none: "כלום",
    yes: "כן",
    no: "לא",
    new: "חדש",
    popular: "פופולרי",
    recommended: "מומלץ",
    premium: "פרימיום",
    free: "חינם",
  },

  a11y: {
    toggleMenu: "החלפת תפריט",
    toggleTheme: "החלפת ערכת נושא",
    selectLanguage: "בחר שפה",
    logo: "לוגו EduSpeak AI",
    skipToContent: "דלג לתוכן הראשי",
  },
};
