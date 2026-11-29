export interface ResearchInterest {
  id: string;
  title: string;
  description: string;
  question?: string;
  link?: { label: string; href: string };
}

export const researchInterests: ResearchInterest[] = [
  {
    id: "ai-for-biology",
    title: "Machine Learning for Biology",
    description: "How can machine learning help us interpret patterns in biological data?",
  },
  {
    id: "computational-biology",
    title: "Computational Biology",
    description: "Using computational models to study how biological systems behave and which mechanisms might explain that behavior.",
  },
  {
    id: "bioinformatics",
    title: "Bioinformatics",
    description: "Developing methods to analyze biological datasets and bring results from different sources together.",
  },
];
