export interface Achievement {
  title: string;
  result: string;
  category: "Competition" | "Leadership" | "Certification";
  year?: string;
  note?: string;
}

export const achievements: Achievement[] = [
  {
    title: "Eastern Visayas Coding Olympics",
    result: "Programming competition winner",
    category: "Competition",
  },
  {
    title: "AbanTeknolohiya 3.0",
    result: "1st Best Tech Pitch",
    category: "Competition",
  },
  {
    title: "SIKAPTala",
    result: "2nd place nationwide",
    category: "Competition",
  },
  {
    title: "DeepCoralAI",
    result: "Technical leadership and programming contributions",
    category: "Leadership",
  },
];
