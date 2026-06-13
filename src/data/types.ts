export type Lang = "en" | "th";

/** A bilingual string — every piece of copy on the site has both languages. */
export type Bi = {
  en: string;
  th: string;
};

export type CaseLink = {
  label: string;
  href: string;
};

export type CaseDecision = {
  title: Bi;
  reason: Bi;
};

/** "work" = deep internal case study, "project" = shipped personal project with a live demo. */
export type CaseKind = "work" | "project";

export type ResumeCase = {
  /** "001", "002", ... shown as CASE 00X */
  index: string;
  slug: string;
  kind: CaseKind;
  title: Bi;
  org: string;
  role: Bi;
  period: string;
  /** preview image under /public, e.g. "/work/taxi.png" */
  image?: string;
  /** demo login hint, shown as a small note */
  credentials?: string;
  summary: Bi;
  problem: Bi;
  built: Bi[];
  stack: string[];
  impact: Bi[];
  decisions: CaseDecision[];
  /** one-line "why this matters" */
  signal: Bi;
  links?: CaseLink[];
};

export type SkillLevel = "production" | "scratch" | "pressure" | "learning";

export type StackGroup = {
  key: string;
  label: Bi;
  items: { name: string; level: SkillLevel }[];
};

export type TimelineTag = "frontend" | "backend" | "database" | "devops" | "gis";

export type TimelineEntry = {
  date: string; // "2024.06"
  title: Bi;
  detail: Bi;
  stack: string[];
  tags: TimelineTag[];
};

export type Metric = {
  value: string;
  label: Bi;
};

export type Principle = {
  index: string;
  text: Bi;
};
