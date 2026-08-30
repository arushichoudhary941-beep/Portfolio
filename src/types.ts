export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: 'Agentic AI' | 'Full-Stack' | 'Healthcare' | 'All';
  timeline: string;
  status: 'In Active Development' | 'Completed' | 'Award Winner';
  badge?: string;
  githubUrl: string;
  demoUrl?: string;
  highlights: string[];
  techStack: string[];
  overview: string;
  keyFeatures: {
    title: string;
    description: string;
    iconName: string;
  }[];
  architecturePoints: string[];
  impactMetric: string;
  simulationType?: 'sehat-ai' | 'lifelink-ai';
}

export interface SkillCategory {
  title: string;
  iconName: string;
  description: string;
  skills: {
    name: string;
    level?: string;
    highlight?: boolean;
  }[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issuedDate: string;
  credentialId?: string;
  badgeColor: string;
  topics: string[];
  iconName: string;
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  location: string;
  date: string;
  rank: string;
  description: string;
  impact: string;
  tags: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  location: string;
  degree: string;
  field?: string;
  period: string;
  score: string;
  scoreType: 'CGPA' | 'Percentage';
  highlights?: string[];
}

export interface TrainingItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  certificateNote?: string;
  points: string[];
  badge: string;
}
