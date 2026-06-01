import type { Locale } from "@/i18n/config";

// The nine licensed activities. icon = Phosphor icon key (see components/Icon.tsx).
export type Service = {
  id: string;
  icon: string;
  image: string;
  title: Record<Locale, string>;
  desc: Record<Locale, string>;
};

export const SERVICES: Service[] = [
  {
    id: "performing-arts",
    icon: "MusicNotes",
    image: "/images/concert-crowd.jpg",
    title: { en: "Performing Arts & Music Festivals", ar: "الفنون الأدائية ومهرجانات الموسيقى" },
    desc: {
      en: "Headline acts, festival stages, and full programmes built for a live crowd.",
      ar: "نجوم العروض ومسارح المهرجانات وبرامج كاملة مصمّمة لجمهور حيّ.",
    },
  },
  {
    id: "laser-lights",
    icon: "Lightning",
    image: "/images/laser-show.jpg",
    title: { en: "Laser & Lights Shows", ar: "عروض الليزر والإضاءة" },
    desc: {
      en: "Choreographed laser and lighting that turns a venue into an experience.",
      ar: "عروض ليزر وإضاءة منسّقة تحوّل المكان إلى تجربة.",
    },
  },
  {
    id: "exhibitions",
    icon: "Buildings",
    image: "/images/ballroom.jpg",
    title: { en: "Exhibition Organizing", ar: "تنظيم المعارض" },
    desc: {
      en: "Exhibitions and showcases planned, built, and staffed from floor to finish.",
      ar: "معارض وعروض نخطّطها ونبنيها ونوفّر طاقمها من الأرض حتى الختام.",
    },
  },
  {
    id: "theatrical",
    icon: "FilmSlate",
    image: "/images/stage-lights.jpg",
    title: { en: "Live Theatrical Show Production", ar: "إنتاج العروض المسرحية الحيّة" },
    desc: {
      en: "Scripted, staged, and produced live theatre with set, sound, and cast.",
      ar: "مسرح حيّ مكتوب ومُخرَج ومُنتَج بالديكور والصوت والممثلين.",
    },
  },
  {
    id: "talent",
    icon: "Star",
    image: "/images/live-band.jpg",
    title: { en: "Artistic Talent Contracting", ar: "التعاقد مع المواهب الفنية" },
    desc: {
      en: "Musicians, performers, and hosts sourced and booked for your event.",
      ar: "موسيقيون وفنانون ومقدّمون نختارهم ونتعاقد معهم لحدثك.",
    },
  },
  {
    id: "hospitality",
    icon: "ForkKnife",
    image: "/images/gala-table.jpg",
    title: { en: "Hospitality Services", ar: "خدمات الضيافة" },
    desc: {
      en: "Food, drink, and guest care that keep the room looked after all night.",
      ar: "طعام وضيافة وعناية بالضيوف تُبقي المكان مُعتنىً به طوال الليل.",
    },
  },
  {
    id: "events",
    icon: "Confetti",
    image: "/images/confetti.jpg",
    title: { en: "Events Organizing & Managing", ar: "تنظيم وإدارة الفعاليات" },
    desc: {
      en: "End-to-end planning and on-the-night management for events of any scale.",
      ar: "تخطيط متكامل وإدارة ليلة الحدث لأي حجم من الفعاليات.",
    },
  },
  {
    id: "fashion",
    icon: "Sparkle",
    image: "/images/fashion-runway.jpg",
    title: { en: "Fashion Shows Organizing", ar: "تنظيم عروض الأزياء" },
    desc: {
      en: "Runways, lighting, and show flow produced for designers and brands.",
      ar: "منصّات عرض وإضاءة وتسلسل عرض نُنتجه للمصمّمين والعلامات.",
    },
  },
  {
    id: "musical-band",
    icon: "MicrophoneStage",
    image: "/images/dj-lights.jpg",
    title: { en: "Musical Band", ar: "فرقة موسيقية" },
    desc: {
      en: "Our own live band and DJs to score the evening, any style you need.",
      ar: "فرقتنا الحيّة ومنسّقو الأغاني لتلحين الأمسية، بأي أسلوب تريده.",
    },
  },
];
