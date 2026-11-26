export type ModuleInfo = {
  name: string;
  href: string;
  icon: string;
  summary: string;
  description: string;
  detail: string;
  tone: string;
};

export const modules: ModuleInfo[] = [
  {
    name: "Discover",
    href: "/discover",
    icon: "⌕",
    summary: "Ask, trace, and explore ideas across source traditions.",
    description: "A thoughtful place to begin a question.",
    detail: "Question and evidence experiences are planned for a future phase. No AI service is connected in this foundation build.",
    tone: "tone-saffron",
  },
  {
    name: "Explorer",
    href: "/explorer",
    icon: "◫",
    summary: "Move through works, people, places, and story structure.",
    description: "Follow the threads that connect a story.",
    detail: "Source-aware browsing and structured records are planned. No source passages or research data are included here.",
    tone: "tone-teal",
  },
  {
    name: "Quest",
    href: "/quest",
    icon: "✳",
    summary: "Build understanding through guided, source-aware learning.",
    description: "Learning experiences, designed with care.",
    detail: "Quizzes and learning progress are planned. This page does not contain active questions or scoring.",
    tone: "tone-blue",
  },
  {
    name: "Animate",
    href: "/animate",
    icon: "▧",
    summary: "Shape selected stories into scenes and visual outlines.",
    description: "A place for stories to take visual form.",
    detail: "Script and storyboard planning is intended for a later phase. No media generation is connected.",
    tone: "tone-rose",
  },
];

export const navigationItems = [
  { name: "Home", href: "/", icon: "⌂" },
  ...modules.map(({ name, href, icon }) => ({ name, href, icon })),
];
