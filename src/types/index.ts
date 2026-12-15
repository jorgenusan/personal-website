export interface ContactInfo {
  email: string;
  githubUrl: string;
  linkedinUrl: string;
}

export interface TimelineHighlight {
  title: string;
  description: string;
  featured?: boolean;
}

export interface TimelineItem {
  id: string;
  title: string;
  company: string;
  companyUrl?: string;
  companyLogo?: string;
  period: string;
  description: string;
  highlights?: TimelineHighlight[];
  technologies?: string[];
  current?: boolean;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  role?: string;
  githubUrl?: string;
  websiteUrl?: string;
  imageUrl?: string;
  featured?: boolean;
}
