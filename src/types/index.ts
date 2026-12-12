export type Language = 'vi' | 'en';

export interface LocalizedString {
  vi: string;
  en: string;
}

export interface LocalizedStringArray {
  vi: string[];
  en: string[];
}

export type ProjectCategory = 'all' | 'fullstack' | 'ai' | 'realtime' | 'commercial';

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  period: string;
  role: LocalizedString;
  badge: LocalizedString;
  description: LocalizedString;
  tech: string[];
  highlights: LocalizedStringArray;
  github: string;
  liveUrl?: string;
  image: string;
  gridClass: string;
}

export interface ArchiveProject {
  title: string;
  period: string;
  summary: LocalizedString;
  tech: string[];
  github: string;
  liveUrl?: string;
}

export type SkillCategory = 'language' | 'frontend' | 'backend' | 'ai_data' | 'devops';

export interface Skill {
  name: string;
  fullName: string;
  category: SkillCategory;
  featured?: boolean;
}

export interface Education {
  school: LocalizedString;
  major: LocalizedString;
  period: string;
  status: LocalizedString;
}

export interface JourneyMilestone {
  period: string;
  type: 'thesis' | 'commercial' | 'leadership' | 'education';
  badge: LocalizedString;
  title: LocalizedString;
  organization: LocalizedString;
  description: LocalizedString;
  metrics?: string[];
  link?: string;
}

export interface StatItem {
  value: string;
  label: LocalizedString;
}

export interface PersonalInfo {
  name: string;
  shortName: string;
  role: string;
  subtitle: LocalizedString;
  heroTagline: LocalizedString;
  phone: string;
  email: string;
  facebook: string;
  github: string;
  portfolioUrl: string;
  location: LocalizedString;
  bio: LocalizedString;
  bioSecondary: LocalizedString;
}
