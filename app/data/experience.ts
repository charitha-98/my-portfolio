export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  location?: string;
  highlights: string[];
  accent: "emerald" | "cyan" | "violet";
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "seekerscloud",
    role: "Software Developer",
    company: "SeekersCloud (Pvt) Ltd",
    duration: "~3 Years",
    location: "Sri Lanka",
    highlights: [
      "Full-stack software development, feature engineering, and production maintenance.",
      "Collaborated across web, mobile, and backend architectures to deliver reliable client solutions.",
    ],
    accent: "emerald",
  },
];
