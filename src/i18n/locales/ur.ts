import type { Dictionary } from "./en";

/**
 * EduSpeak AI — Urdu Dictionary (اردو) — RTL
 * Developer: Mohamed Ragab Abdel Moneim
 */
export const ur: Dictionary = {
  app: {
    name: "EduSpeak AI",
    tagline: "AI کے ساتھ انگریزی میں مہارت حاصل کریں",
    description: "AI سے چلنے والا سب سے جدید انگریزی سیکھنے کا پلیٹ فارم۔ ذاتی AI ٹیوشن، حقیقی وقت میں رائے اور ایک پریمیم تعلیمی تجربے کے ساتھ انگریزی سیکھیں، مشق کریں اور مہارت حاصل کریں۔",
    developer: "Mohamed Ragab Abdel Moneim",
    developedBy: "ڈویلپر: Mohamed Ragab Abdel Moneim",
  },

  splash: {
    loading: "آپ کا تعلیمی تجربہ لوڈ ہو رہا ہے…",
    initializing: "AI ٹیوٹرز شروع کیے جا رہے ہیں…",
    welcome: "خوش آمدید",
  },

  nav: {
    home: "ہوم",
    learn: "سیکیں",
    practice: "مشق",
    aiTools: "AI ٹولز",
    translate: "ترجمہ",
    profile: "پروفائل",
    certificates: "سرٹیفکیٹس",
    leaderboard: "لیڈر بورڈ",
    admin: "ایڈمن",
    about: "تعارف",
    settings: "ترتیبات",
    login: "لاگ ان",
    signup: "سائن اپ",
    logout: "لاگ آؤٹ",
    dashboard: "ڈیش بورڈ",
    menu: "مینو",
    close: "بند کریں",
  },

  controls: {
    theme: "تھیم",
    light: "روشن",
    dark: "گہرا",
    system: "سسٹم",
    language: "زبان",
    selectLanguage: "زبان منتخب کریں",
    searchLanguage: "زبان تلاش کریں…",
  },

  hero: {
    badge: "جدید AI سے چلائیں",
    title: "سمارٹ طریقے سے انگریزی سیکھیں",
    titleHighlight: "AI کے ساتھ",
    subtitle: "ذاتی AI ٹیوٹرز، حقیقی وقت میں تلفظ کی رائے، immersion اسباق اور پریمیم گیمیفائیڈ تجربہ — سب ایک ہی پلیٹ فارم پر۔",
    ctaStart: "مفت شروع کریں",
    ctaExplore: "خصوصیات دیکھیں",
    stat1Value: "27+",
    stat1Label: "زبانیں",
    stat2Value: "6",
    stat2Label: "CEFR سطحیں (A1–C2)",
    stat3Value: "22+",
    stat3Label: "AI ٹیوٹرز",
    stat4Value: "∞",
    stat4Label: "اسباق",
  },

  features: {
    title: "انگریزی میں مہارت کے لیے آپ کو جو کچھ درکار ہے",
    subtitle: "Duolingo، ELSA، ChatGPT اور Grammarly کے بہترین امتزاج کا مکمل نظام — AI سے چلایا گیا۔",
    aiTeacher: {
      title: "AI انگریزی ٹیچر",
      desc: "آپ کی سطح اور اہداف کے مطابق ڈھلنے والا ذاتی 1-آن-1 ٹیوشن۔",
    },
    conversation: {
      title: "AI گفتگو پارٹنر",
      desc: "کسی بھی صورتحال میں قدرتی جواب دینے والے AI کے ساتھ بولنے کی مشق کریں۔",
    },
    grammar: {
      title: "AI گرامر اصلاح",
      desc: "فوری، سیاق و سباق سے آگاہ گرامر اصلاح تفصیلی وضاحت کے ساتھ۔",
    },
    pronunciation: {
      title: "AI تلفظ تجزیہ",
      desc: "بولیں اور ہر آواز، تاکید اور لہجے پر درست رائے حاصل کریں۔",
    },
    vocabulary: {
      title: "AI لغت کوچ",
      desc: "فاصلاتی تکرار سے صحیح وقت پر صحیح الفاظ سیکھیں۔",
    },
    writing: {
      title: "AI تحریر جائزہ",
      desc: "مضامین جمع کرائیں اور IELTS ممتحنین کی طرح نشان زد رائے حاصل کریں۔",
    },
    studyPlan: {
      title: "AI ذاتی مطالعہ پلان",
      desc: "آپ کی پیش رفت اور شیڈول کے ساتھ ارتقاء پذیر متحرک پلان۔",
    },
    certificates: {
      title: "تصدیق شدہ سرٹیفکیٹس",
      desc: "ہر سطح کے بعد QR تصدیق کے ساتھ خوبصورت سرٹیفکیٹس حاصل کریں۔",
    },
    translation: {
      title: "عالمی ترجمہ",
      desc: "فوری طور پر متن، آواز، تصاویر، PDF اور گفتگو ترجمہ کریں۔",
    },
    gamification: {
      title: "گیمیفائیڈ تعلیم",
      desc: "XP، سکے، سلسلے، لیڈر بورڈز اور سیزن پاسز آپ کو برقرار رکھتے ہیں۔",
    },
  },

  levels: {
    title: "ابتدائی سے مہارت تک آپ کا سفر",
    subtitle: "CEFR کے مطابق چھ سطحيں، ہر ایک میں لغت، گرامر، پڑھنا، لکھنا، بولنا، سننا، تلفظ اور امتحانات۔",
    a1: { name: "A1 — مبتدی", desc: "سلام، تعارف اور سادہ روزمرہ کے حالات سے نمٹنا۔" },
    a2: { name: "A2 — ابتدائی", desc: "روایتی کاموں میں بات چیت اور اپنی پس منظر کی وضاحت۔" },
    b1: { name: "B1 — درمیانی", desc: "زیادہ تر سفر کے حالات سے نمٹنا اور واقف موضوعات پر گفتگو۔" },
    b2: { name: "B2 — اعلیٰ درمیانی", desc: "روانی سے بات چیت اور پیچیدہ نقطہ ہائے نظر سمجھانا۔" },
    c1: { name: "C1 — اعلیٰ", desc: "سماجی، تعلیمی اور پیشہ ورانہ اہداف کے لیے زبان کا لچکدار استعمال۔" },
    c2: { name: "C2 — مہارت", desc: "تقریباً سب کچھ سمجھنا اور درست اظہار۔" },
    locked: "بند",
    unlockHint: "کھولنے کے لیے پچھلا سطح مکمل کریں",
    start: "شروع کریں",
    continue: "جاری رکھیں",
  },

  aiShowcase: {
    title: "اپنی AI تعلیم ٹیم سے ملیں",
    subtitle: "22+ ماہر AI ٹیوٹرز آپ کی پیش رفت کو تیز کرنے کے لیے ایک ساتھ کام کر رہے ہیں۔",
    coach: "کیریئر انگریزی کوچ",
    ielts: "IELTS کوچ",
    toefl: "TOEFL کوچ",
    business: "بزنس انگریزی کوچ",
    interview: "انٹرویو سمولیٹر",
    motivation: "تحریکی کوچ",
    weakness: "کمزوری کی نشاندہی",
    prediction: "پیش رفت کی پیش گوئی",
    explore: "تمام AI ٹولز دیکھیں",
  },

  cta: {
    title: "کیا اپنی انگریزی بدلنے کے لیے تیار ہیں؟",
    subtitle: "AI سے انگریزی میں مہارت حاصل کرنے والے ہزاروں سیکھنے والوں میں شامل ہوں۔ مفت شروع — کریڈٹ کارڈ کی ضرورت نہیں۔",
    button: "مفت اکاؤنٹ بنائیں",
    secondary: "ڈیمو دیکھیں",
  },

  footer: {
    tagline: "AI سے چلنے والا سب سے جدید انگریزی سیکھنے کا پلیٹ فارم۔",
    product: "پروڈکٹ",
    resources: "وسائل",
    company: "کمپنی",
    about: "تعارف",
    blog: "بلاگ",
    careers: "کیرئیر",
    help: "مدد مرکز",
    privacy: "رازداری پالیسی",
    terms: "خدمت کی شرائط",
    contact: "رابطہ",
    rights: "جملہ حقوق محفوظ ہیں۔",
    madeWith: "دنیا بھر کے زبان سیکھنے والوں کے لیے جوش سے بنایا گیا۔",
    version: "ورژن",
  },

  common: {
    loading: "لوڈ ہو رہا ہے…",
    error: "کچھ غلط ہو گیا",
    retry: "دوبارہ کوشش",
    cancel: "منسوخ",
    save: "محفوظ کریں",
    delete: "حذف کریں",
    edit: "ترمیم",
    confirm: "تصدیق",
    next: "اگلا",
    previous: "پچھلا",
    back: "واپس",
    skip: "چھوڑیں",
    finish: "مکمل",
    search: "تلاش",
    filter: "فلٹر",
    sort: "ترتیب",
    all: "تمام",
    none: "کوئی نہیں",
    yes: "ہاں",
    no: "نہیں",
    new: "نیا",
    popular: "مقبول",
    recommended: "تجویز کردہ",
    premium: "پریمیم",
    free: "مفت",
  },

  a11y: {
    toggleMenu: "مینو ٹوگل کریں",
    toggleTheme: "تھیم ٹوگل کریں",
    selectLanguage: "زبان منتخب کریں",
    logo: "EduSpeak AI لوگو",
    skipToContent: "مرکزی مواد پر جائیں",
  },
};
