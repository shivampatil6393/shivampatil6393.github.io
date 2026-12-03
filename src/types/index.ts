export interface PersonalInfo {
  name: {
    first: string;
    middle: string;
    last: string;
  };
  title: string;
  headline: string;
  subHeadline: string;
  education: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  interests: string[];
  sports: string;
  availability: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  approach: string;
  features: string[];
  techStack: {
    frontend?: string[];
    backend?: string[];
    ai?: string[];
    infrastructure?: string[];
    integrations?: string[];
  };
  status: string;
  github: string | null;
  live: string | null;
  thumbnail: string;
  images: string[];
  featured: boolean;
}

export interface Skill {
  name: string;
  level: 'proficient' | 'learning';
}

export interface SkillsCategory {
  [key: string]: Skill[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
  description: string;
  achievements: string[];
  current: boolean;
}

export interface Internship {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  image: string;
  verified: boolean;
}

export interface Athletics {
  sport: string;
  level: string;
  yearsActive: string;
  achievements: string[];
  philosophy: string;
  images: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: string;
}

export interface ContactInfo {
  headline: string;
  subHeadline: string;
  email: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}