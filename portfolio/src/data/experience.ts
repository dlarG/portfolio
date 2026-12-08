export interface ExperienceEntry {
  role: string;
  org: string;
  period: string;
  sections: { heading: string; items: string[] }[];
}

export const experience: ExperienceEntry[] = [
  {
    role: "Contract of Service Faculty",
    org: "Southern Leyte State University (SLSU)",
    period: "TODO: start year – Present",
    sections: [
      { heading: "Teaching responsibilities", items: [] },
      { heading: "Courses handled", items: [] },
      { heading: "Academic and institutional contributions", items: [] },
      { heading: "Technical responsibilities", items: [] },
      { heading: "Community extension", items: [] },
      { heading: "Accomplishments", items: [] },
    ],
  },
];
