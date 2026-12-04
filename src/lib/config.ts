// Centrale configuratie voor de hub. Pas hier links, campagne, contact en
// wettelijke gegevens aan — de pagina zelf hoeft niet aangepast te worden.

export type SocialLink = {
  id: string;
  label: string;
  url: string;
  icon: "youtube" | "instagram" | "tiktok" | "snapchat" | "youtubePlay" | "podcast";
};

export type ProjectCard = {
  id: string;
  label: string;
  sublabel?: string;
  italicSublabel?: boolean;
  url: string;
  image?: string;
  size: "lg" | "md" | "sm";
};

export type Campaign = {
  id: string;
  active: boolean;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  url: string;
  image: string;
  video?: string; // speelt vanzelf af zonder geluid; image is dan de stilstaande voorvertoning
  disclosure?: string; // kleine reclamevermelding, bv. "Samenwerking"
  endsAt?: string; // ISO date — campagne verdwijnt automatisch na dit moment
};

export const profile = {
  name: "Enzo Knol",
  heroImage: "/images/hero-enzo.jpg",
  // Eigen .mp4 als achtergrond — heeft voorrang op alles hieronder zodra ingevuld.
  heroVideo: null as string | null,
  // Specifieke YouTube-video vastpinnen als achtergrond (bv. tijdens een campagne) —
  // heeft voorrang op de automatische "nieuwste video". Zet op null om automatisch
  // altijd de nieuwste vlog te tonen.
  pinnedVideoId: null as string | null,
};

export const socials: SocialLink[] = [
  { id: "youtube-vlog", label: "YouTube", url: "https://www.youtube.com/@EnzoKnol", icon: "youtube" },
  { id: "instagram", label: "Instagram", url: "https://www.instagram.com/enzoknol/", icon: "instagram" },
  { id: "tiktok", label: "TikTok", url: "https://www.tiktok.com/@enzoknol?lang=nl-nl", icon: "tiktok" },
  { id: "snapchat", label: "Snapchat", url: "https://www.snapchat.com/add/enzoknol", icon: "snapchat" },
  { id: "youtube-game", label: "YouTube Gaming", url: "https://www.youtube.com/@EnzoKnol2/videos", icon: "youtubePlay" },
  { id: "de-bennies", label: "De Bennies", url: "https://podimo.nl/debennies", icon: "podcast" },
];

export const projects: ProjectCard[] = [
  {
    id: "knolpower",
    label: "Knolpower",
    sublabel: "Officiële webshop & merch",
    url: "https://knolpower.nl",
    image: "/images/knolpower-store.jpg",
    size: "lg",
  },
  {
    id: "knoldex",
    label: "KnolDex",
    sublabel: "De Collectibles webshop",
    url: "https://knoldex.nl",
    image: "/images/knoldex-live.jpg",
    size: "lg",
  },
  // KP Active: bewust nog niet live — pas terugzetten zodra de definitieve foto er is.
  // {
  //   id: "kp-active",
  //   label: "KP Active",
  //   sublabel: "Designed to move. Made to empower.",
  //   italicSublabel: true,
  //   url: "https://knolpower.nl/collections/kp-active",
  //   image: "/images/kp-active.jpg",
  //   size: "md",
  // },
  {
    id: "focusdrink",
    label: "Focus Drink",
    sublabel: "Functional drink",
    url: "https://focusdrink.nl",
    image: "/images/focusdrink.jpg",
    size: "md",
  },
];

// Uitgelichte kaarten, in deze volgorde van boven naar beneden.
// Zet active op false (of vul endsAt in) om een kaart te laten verdwijnen.
export const campaigns: Campaign[] = [
  {
    id: "dobble",
    active: true,
    eyebrow: "Actie",
    title: "Bestel Dobble hier!",
    description: "En krijg t/m 31 december de Dobble handschoenen er gratis bij.",
    ctaLabel: "Bestel nu",
    url: "https://partner.bol.com/c/ShvPQhIHh",
    image: "/images/dobble-poster.jpg",
    video: "/videos/dobble.mp4",
    disclosure: "Samenwerking",
    // Einddatum volgt, bijvoorbeeld: endsAt: "2026-12-31T23:59:59+01:00",
  },
  {
    id: "knoldex-acryl-cases",
    active: false,
    eyebrow: "Nieuw",
    title: "Nieuw! KnolDex Acryl Cases",
    description:
      "Bewaar, bescherm en presenteer je favoriete items met de nieuwe Acryl Cases van KnolDex! 🔥",
    ctaLabel: "Shop nu",
    url: "https://knoldex.nl",
    image: "/images/knoldex-acryl-cases.jpg",
  },
];

export const contact = {
  label: "Zakelijk contact",
  sublabel: "Management, samenwerkingen & pers",
  email: "zakelijk@knolpower.nl",
};

export const legal = {
  accountName: "@EnzoKnol",
  oversight: "Dit account staat onder toezicht van het Commissariaat voor de Media.",
  contactLine: "zakelijk@knolpower.nl",
};
