export interface Experience {
  id: number;
  year: string;
  title: string;
  company: string;
  location: string;
  description: string;
  achievements?: string[];
  cvLacUrl?: string;
}

export interface ExperienceData {
  experience: Experience[];
}
