export type Program = {
  id: string;
  title: string;
  description: string;
  status: "Planned focus area";
};

export const programs: Program[] = [
  {
    id: "education",
    title: "Education",
    description: "Keeping children in school: materials, tuition support, safe study spaces.",
    status: "Planned focus area",
  },
  {
    id: "nutrition",
    title: "Nutrition",
    description: "Regular, healthy meals for children who need them.",
    status: "Planned focus area",
  },
  {
    id: "health",
    title: "Health",
    description: "Check-ups, basic care and awareness.",
    status: "Planned focus area",
  },
  {
    id: "safe-spaces",
    title: "Safe spaces",
    description: "Places to learn and play, protected and supervised.",
    status: "Planned focus area",
  },
];
