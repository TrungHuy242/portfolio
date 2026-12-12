export type Language = 'vi' | 'en';

export interface LocalizedString {
  vi: string;
  en: string;
}

export interface LocalizedStringArray {
  vi: string[];
  en: string[];
}

export interface ProjectSpecRow {
  label: LocalizedString;
  value: LocalizedString;
}

export interface Project {
  id: string;
  title: string;
  domainLabel: string;
  period: string;
  role: LocalizedString;
  metric: LocalizedString;
  description: LocalizedString;
  tech: string[];
  highlights: LocalizedStringArray;
  github: string;
  liveUrl?: string;
  screenshot?: {
    src: string;
    width: number;
    height: number;
    alt: LocalizedString;
  };
  specs: ProjectSpecRow[];
}

export type ArchiveCategory = 'all' | 'ai' | 'fintech' | 'web';

export interface ArchiveProject {
  id: string;
  category: Exclude<ArchiveCategory, 'all'>;
  title: string;
  period: string;
  summary: LocalizedString;
  stack: string[];
  github: string;
  liveUrl?: string;
}

export interface CapabilityBlock {
  iconKey: 'backend' | 'frontend' | 'database' | 'ai' | 'devops';
  title: LocalizedString;
  summary: LocalizedString;
  tags: string[];
}

export interface JourneyRecord {
  period: string;
  roleBadge: LocalizedString;
  title: LocalizedString;
  place: LocalizedString;
  detail: LocalizedString;
}

export interface PersonalInfo {
  name: string;
  shortName: string;
  phone: string;
  phoneDisplay: string;
  email: string;
  facebook: string;
  github: string;
  portfolioUrl: string;
  city: LocalizedString;
  school: LocalizedString;
  degree: LocalizedString;
}
