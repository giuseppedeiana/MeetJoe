export interface ProfileDetails {
  name: string;
  title: string;
  subtitle: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  bio: string;
  conductorManifesto: string;
}

export interface SkillCard {
  id: string;
  category: "leadership" | "operations" | "coaching" | "guest";
  title: string;
  description: string;
  details: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface Metric {
  id: string;
  label: string;
  value: string;
  description: string;
}

export interface OrchestraSection {
  id: "front" | "back" | "audience";
  name: string;
  role: string;
  analogy: string;
  managerAction: string;
  result: string;
}
