export interface ContactInfo {
  email: string;
  githubUrl: string;
  linkedinUrl: string;
}

export interface PersonalInfo extends ContactInfo {
  name: string;
  title: string;
  description: string;
  photoUrl: string;
  cvUrl: string;
}

export interface TimelineItem {
  id: string;
  title: string;
  company: string;
  companyUrl?: string;
  companyLogo?: string;
  period: string;
  description: string;
  technologies?: string[];
  current?: boolean;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  imageUrl?: string;
  featured?: boolean;
}