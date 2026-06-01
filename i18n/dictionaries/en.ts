// Widened (no `as const`) so the Arabic dictionary can conform to the same shape.
const en = {
  meta: {
    title: "AlQasr AlMalaki Events | Dubai Event Design, Production & Management",
    description:
      "AlQasr AlMalaki Events is a Dubai-based events and entertainment company. We design, produce, and manage live experiences across the UAE.",
  },
  brand: {
    name: "AlQasr AlMalaki Events",
    short: "AlQasr AlMalaki",
    tagline: "Where art meets celebration",
    established: "Established in Dubai, 2025",
  },
  nav: {
    home: "Home",
    about: "About",
    services: "Services",
    contact: "Contact",
    cta: "Plan your event",
    menu: "Menu",
    close: "Close",
  },
  langSwitch: {
    label: "Language",
    toEnglish: "English",
    toArabic: "العربية",
  },
  hero: {
    eyebrow: "Dubai events & entertainment",
    titleLead: "Where art meets",
    titleHighlight: "celebration",
    subtitle:
      "Full-service event design, production, and management across the UAE. We build live experiences worth remembering.",
    ctaPrimary: "Plan your event",
    ctaSecondary: "Explore services",
  },
  intro: {
    statement:
      "AlQasr AlMalaki Events is a Dubai-based events and entertainment company. We design, produce, and manage celebrations of every scale, joining artistic, musical, and hospitality services into one experience handled end to end.",
  },
  capabilities: {
    heading: "Three disciplines, one team",
    items: [
      {
        key: "design",
        title: "Design",
        body: "We shape the concept, look, and atmosphere of your event, from stage to seating.",
      },
      {
        key: "production",
        title: "Production",
        body: "Lighting, sound, staging, and crew, delivered and run by our own people.",
      },
      {
        key: "management",
        title: "Management",
        body: "One point of contact from first brief to final curtain, on time and on budget.",
      },
    ],
  },
  servicesPreview: {
    heading: "What we do",
    body: "Nine licensed activities under one roof, so a single team carries your event from idea to applause.",
    viewAll: "View all services",
  },
  vision: {
    heading: "Our vision",
    body: "To be a leading creative force in the UAE's event industry, delivering innovative, artistic, and unforgettable experiences.",
  },
  cta: {
    heading: "Ready to plan your event?",
    body: "Tell us what you have in mind. We will shape it into a night people talk about.",
    button: "Plan your event",
  },
  services: {
    eyebrow: "Our services",
    heading: "Everything your event needs",
    body: "From the first concept to the final encore, every part is licensed, planned, and run in-house.",
    process: {
      heading: "How we work",
      steps: [
        {
          title: "Brief and vision",
          body: "We listen to the occasion, the guests, and the feeling you want in the room.",
        },
        {
          title: "Design and plan",
          body: "Concept, layout, talent, and timeline, costed and confirmed before we build.",
        },
        {
          title: "Build and rehearse",
          body: "Staging, lighting, sound, and performers, set up and run through on site.",
        },
        {
          title: "Run the night",
          body: "Our team manages the show end to end so you can be a guest at your own event.",
        },
      ],
    },
  },
  about: {
    eyebrow: "About the company",
    heading: "A creative house for live experiences",
    overview:
      "AlQasr AlMalaki Events is a Dubai-based events and entertainment company specializing in full-service event design, production, and management. The company offers artistic, musical, and hospitality services, delivering exceptional live experiences across the UAE.",
    visionHeading: "Our vision",
    visionBody:
      "To be a leading creative force in the UAE's event industry, delivering innovative, artistic, and unforgettable experiences.",
    taglineHeading: "Where art meets celebration",
    taglineBody:
      "Every event we touch sits where craft and joy meet. Design carries the idea, production makes it real, and the night becomes a memory.",
    valuesHeading: "What sets us apart",
    values: [
      {
        title: "In-house production",
        body: "Lighting, sound, staging, and crew run by our own team, not subcontracted away.",
      },
      {
        title: "One accountable team",
        body: "A single point of contact owns your event from the first brief to the last guest.",
      },
      {
        title: "Bilingual and Dubai-based",
        body: "We work in English and Arabic, across Dubai and the wider UAE.",
      },
      {
        title: "Artistry first",
        body: "Performers, musicians, and designers shape the experience, not just the logistics.",
      },
    ],
  },
  contact: {
    eyebrow: "Plan your event",
    heading: "Let's build your next celebration",
    body: "Share the date, the place, and what you have in mind. We reply within one business day.",
    detailsHeading: "Contact details",
    phoneLabel: "Phone and WhatsApp",
    emailLabel: "Email",
    addressLabel: "Office",
    address: "Office M04-025, Coastal Building M04, Al Twar Fifth, Dubai, United Arab Emirates",
    hoursLabel: "Hours",
    hours: "Sunday to Thursday, 9:00 to 18:00",
    whatsappButton: "Message on WhatsApp",
    viewMap: "View on Google Maps",
    form: {
      heading: "Send a message",
      name: "Full name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "you@example.com",
      phone: "Phone",
      phonePlaceholder: "+971 ...",
      eventType: "Event type",
      eventTypeOptions: [
        "Wedding",
        "Corporate event",
        "Concert or festival",
        "Fashion show",
        "Private celebration",
        "Other",
      ],
      message: "Tell us about your event",
      messagePlaceholder: "Date, location, guest count, and what you have in mind",
      submit: "Send message",
      submitting: "Sending...",
      successTitle: "Message sent",
      successBody: "Thank you. We will reply within one business day.",
      errorTitle: "Something went wrong",
      errorBody: "Please try again, or reach us directly by phone or email.",
      mailtoFallback: "Email us directly instead",
      required: "This field is required",
      invalidEmail: "Please enter a valid email address",
    },
  },
  footer: {
    tagline: "Where art meets celebration.",
    blurb: "Dubai-based event design, production, and management across the UAE.",
    explore: "Explore",
    reach: "Get in touch",
    licensed: "Licensed in Dubai by the Department of Economy and Tourism.",
    rights: "All rights reserved.",
  },
};

export default en;
export type Dictionary = typeof en;
