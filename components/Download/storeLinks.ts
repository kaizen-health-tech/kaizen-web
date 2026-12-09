import type { DownloadFeature, PhoneScreen, StoreLink } from "@/types/download";

export const APP_STORE_URL =
  "https://apps.apple.com/us/app/kaizen-health-family/id6472772538";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=io.kaizenhealth.app";

export const STORE_LINKS: StoreLink[] = [
  {
    href: APP_STORE_URL,
    image: "/images/hero/app-store-dark.svg",
    alt: "Download on the App Store",
    width: 119,
  },
  {
    href: PLAY_STORE_URL,
    image: "/images/hero/android-store-dark.svg",
    alt: "Get it on Google Play",
    width: 135,
  },
];

const SCREENS = {
  home: {
    src: "/images/download/Home-Screen.png",
    alt: "Kaizen home screen with family member overview, medication and upcoming events",
    width: 390,
    height: 1916,
  },
  records: {
    src: "/images/download/Document-List.png",
    alt: "Health records list with notes, medications and files",
    width: 1170,
    height: 2841,
  },
  addRecord: {
    src: "/images/download/Create-note.png",
    alt: "Add health record form for a note shared with a family group",
    width: 1170,
    height: 3513,
  },
  connections: {
    src: "/images/download/Connections.png",
    alt: "Profile screen showing connections to wearables, Google Drive and Calendar",
    width: 780,
    height: 1950,
  },
} satisfies Record<string, PhoneScreen>;

export const HERO_SCREENS: PhoneScreen[] = [
  SCREENS.home,
  SCREENS.records,
  SCREENS.addRecord,
  SCREENS.connections,
];

export const FEATURES: DownloadFeature[] = [
  {
    title: "Everyone you look after, at a glance",
    description:
      "One home screen for each family member’s overview, medications and upcoming appointments.",
    screen: SCREENS.home,
  },
  {
    title: "Every record, one search",
    description:
      "Notes, lab results, medications and files in one list. Find any of it in seconds.",
    screen: SCREENS.records,
  },
  {
    title: "Add anything in seconds",
    description:
      "Save a note, file, medication or event, then choose who in the family can see it.",
    screen: SCREENS.addRecord,
  },
  {
    title: "Bring your data together",
    description:
      "Connect wearables, Google Drive, Calendar and health records.",
    screen: SCREENS.connections,
  },
];

export const KAI_PROMPTS = {
  top: [
    "What did the doctor say about Mom’s results?",
    "Summarize Dad’s last visit",
    "Which medications is Sam taking?",
    "Explain this lab report in plain English",
    "What should I ask at the cardiology appointment?",
  ],
  bottom: [
    "Find Mom’s latest blood work",
    "Make a list for tomorrow’s appointment",
    "Who else can see Dad’s records?",
    "What changed since last month?",
    "Add this prescription to Sam’s profile",
  ],
};
