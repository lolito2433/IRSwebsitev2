
export type Language = 'FR' | 'EN' | 'DE' | 'ES';

export interface NavItem {
  label: string;
  path: string;
}

export interface ExpertiseCard {
  id: string;
  title: string;
  description: string;
  icon?: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ReferenceItem {
  title: string;
  institution: string;
  year: string;
  type: string;
}
