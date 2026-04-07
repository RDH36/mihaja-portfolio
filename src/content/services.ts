import type { Service } from "./types";

export const services: Service[] = [
  {
    id: "coordination",
    title: {
      fr: "Coordination jour J",
      en: "Day-of Coordination",
    },
    tagline: {
      fr: "Vous avez tout préparé. Je m'occupe du reste.",
      en: "You've planned everything. I take care of the rest.",
    },
    description: {
      fr: "Vous avez imaginé chaque détail de votre événement, mais vous voulez le vivre pleinement le jour J. Je prends le relais sur la logistique, la coordination des prestataires et le timing, pour que vous n'ayez plus qu'à profiter.",
      en: "You've imagined every detail of your event, but you want to fully experience the day. I take over logistics, vendor coordination and timing, so all you have to do is enjoy.",
    },
    includes: [
      {
        fr: "Réunion de briefing complète avant le jour J",
        en: "Complete briefing meeting before the event",
      },
      {
        fr: "Coordination de tous les prestataires",
        en: "Coordination of all vendors",
      },
      {
        fr: "Gestion du planning et du timing",
        en: "Schedule and timing management",
      },
      {
        fr: "Présence sur place toute la journée",
        en: "On-site presence throughout the day",
      },
      {
        fr: "Résolution des imprévus en temps réel",
        en: "Real-time troubleshooting",
      },
      {
        fr: "Bilan post-événement",
        en: "Post-event debrief",
      },
    ],
    icon: "calendar-clock",
  },
  {
    id: "organization",
    title: {
      fr: "Organisation complète",
      en: "Full Event Planning",
    },
    tagline: {
      fr: "De l'idée au dernier sourire, je vous accompagne.",
      en: "From the first idea to the last smile, I'm with you.",
    },
    description: {
      fr: "Une prise en charge complète, de la conception créative à la coordination du jour J. Choix des prestataires, scénographie, recherche de lieu, budget, planning : je m'occupe de tout pour créer un événement à votre image, dans le respect de votre budget et de vos valeurs.",
      en: "End-to-end planning, from creative concept to day-of coordination. Vendor selection, scenography, venue scouting, budget, schedule: I take care of everything to create an event that reflects you, within your budget and values.",
    },
    includes: [
      {
        fr: "Conception créative et direction artistique",
        en: "Creative concept and art direction",
      },
      {
        fr: "Recherche et sélection du lieu",
        en: "Venue scouting and selection",
      },
      {
        fr: "Sélection et négociation des prestataires",
        en: "Vendor selection and negotiation",
      },
      {
        fr: "Gestion budgétaire transparente",
        en: "Transparent budget management",
      },
      {
        fr: "Scénographie et décoration éco-responsables",
        en: "Eco-responsible scenography and decoration",
      },
      {
        fr: "Coordination jour J incluse",
        en: "Day-of coordination included",
      },
    ],
    icon: "sparkles",
  },
];
