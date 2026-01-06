
export type Language = 'vi' | 'en';

export interface Lead {
  id?: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  type: 'trial' | 'demo';
  timestamp: number;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Feature {
  name: string;
  description: string;
  icon?: string;
}

export interface Metric {
  label: string;
  value: string;
}

export interface SectionContent {
  hero: {
    headline: string;
    subheadline: string;
    highlight: string;
    cta_primary: string;
    cta_secondary: string;
  };
  pain_points: {
    title: string;
    items: string[];
  };
  solution: {
    title: string;
    description: string;
  };
  features: {
    title: string;
    items: Feature[];
  };
  benefits: {
    title: string;
    metrics: string[];
  };
  use_cases: {
    title: string;
    items: string[];
  };
  trust: {
    title: string;
    reasons: string[];
  };
  cta_primary: {
    title: string;
    description: string;
    button: string;
  };
  cta_secondary: {
    title: string;
    description: string;
    button: string;
  };
  footer: {
    copyright: string;
    note: string;
    hotline_label: string;
    website_label: string;
  };
}

export type AppContent = Record<Language, SectionContent>;
