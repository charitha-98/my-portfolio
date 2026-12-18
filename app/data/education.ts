export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  metaLabel?: string;
  metaValue?: string;
  accent: "cyan" | "emerald" | "violet";
}

export const EDUCATION: EducationItem[] = [
  {
    id: "ucsc-it",
    institution: "University of Colombo School of Computing",
    degree: "Bachelor's degree, Reading Information Technology",
    period: "Oct 2024 – Dec 2028",
    metaLabel: "Skills",
    metaValue: "Engineering",
    accent: "cyan",
  },
  {
    id: "uoc-bba",
    institution: "University of Colombo",
    degree: "Bachelor of Business Administration - BBA, Reading International Business",
    period: "Jan 2022 – Dec 2023",
    accent: "violet",
  },
  {
    id: "sitc-cyber",
    institution: "SITC Campus",
    degree: "Diploma in cyber security and ethical hacking, Information Technology",
    period: "Feb 2023 – Jul 2023",
    metaLabel: "Grade",
    metaValue: "A",
    accent: "emerald",
  },
];
