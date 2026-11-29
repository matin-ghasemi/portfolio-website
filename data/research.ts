
export interface ResearchInterest {
  id: string;
  title: string;
  description: string;
  icon: "brain" | "dna" | "database";
  keywords: string[];
}

export const researchInterests: ResearchInterest[] = [
  {
    id: "ai-for-biology",
    title: "AI for Biology",
    description:
      "Exploring machine learning and deep learning methods to address complex biological problems and support biological discovery.",
    icon: "brain",
    keywords: [
      "Machine Learning",
      "Deep Learning",
      "AI for Science",
    ],
  },

  {
    id: "computational-biology",
    title: "Computational Biology",
    description:
      "Using computational approaches to investigate biological systems, understand their underlying mechanisms, and model complex biological processes.",
    icon: "dna",
    keywords: [
      "Biological Systems",
      "Computational Modeling",
    ],
  },

  {
    id: "bioinformatics",
    title: "Bioinformatics",
    description:
      "Developing computational methods for analyzing, integrating, and interpreting complex biological data.",
    icon: "database",
    keywords: [
      "Biological Data",
      "Data Analysis",
      "Data Integration",
    ],
  },
];
