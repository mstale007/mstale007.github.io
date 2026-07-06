// The single typed shape for all site content. Every section reads from `content.ts`.

export type DomainId = 'web' | 'ml' | 'ar' | 'systems';

export interface Metric {
  value: string; // "70%", "45M", "60M+"
  label: string; // "latency reduced", "users scored"
}

export interface LinkRef {
  label: string;
  url: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location?: string;
  period: string;
  domain: DomainId;
  summary: string;
  highlights: string[];
  metrics?: Metric[];
  stack: string[];
  links?: LinkRef[];
}

export interface Project {
  id: string;
  title: string;
  blurb: string;
  domain: DomainId;
  tags: string[];
  metrics?: Metric[];
  links?: LinkRef[];
  featured?: boolean;
}

export interface Domain {
  id: DomainId;
  index: number; // 1..4
  kicker: string; // "01 — Systems"
  title: string; // "Systems Engineering"
  tagline: string; // one bold line
  description: string; // short paragraph
  experienceIds: string[];
  projectIds: string[];
  /** which pop accent (0..2) this world leans on for its motif */
  accent: 0 | 1 | 2;
}

export interface Achievement {
  id: string;
  title: string;
  detail: string;
  href?: string;
  year?: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  detail: string;
  period: string;
  location: string;
}

export interface VideoPlaylist {
  id: string;
  title: string;
  blurb: string;
  url: string;
  videoId: string; // for the thumbnail
}

/** Keys map to a logo/monogram in <CompanyLogo>. */
export type CompanyKey =
  | 'microsoft'
  | 'intel'
  | 'deutschebank'
  | 'ola'
  | 'usc'
  | 'snap'
  | 'oneplus'
  | 'vit'
  | 'google';

export interface SiteContent {
  name: string;
  role: string;
  headline: string[]; // display lines
  intro: string;
  location: string;
  availability: string;
  tagline: string;
  contact: {
    email: string;
    linkedin: string;
    github: string;
    youtube: string;
    resumeUrl: string;
  };
  stats: { value: string; label: string }[];
  /** chronological experience IDs for the top timeline */
  timeline: string[];
  domains: Domain[];
  experiences: Experience[];
  projects: Project[];
  videos: { kicker: string; intro: string; playlists: VideoPlaylist[] };
  achievements: Achievement[];
  skills: SkillGroup[];
  education: EducationItem[];
}
