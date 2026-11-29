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

export interface ResearchWork {
  id: string;
  title: string;
  kind: "thesis" | "research";
  summary: string;
  year?: number;
  selected?: boolean;
  /** Set only when the matching static detail route exists. */
  detailHref?: `/research/${string}`;
  abstract?: string;
  problem?: string;
  methods?: string;
  experiments?: string;
  contribution?: string;
  findings?: string;
  discussion?: string;
  links?: { label: string; href: string }[];
  figure?: { src: string; alt: string; width: number; height: number; caption: string };
}

// Add documented scientific work here, not sample records.
export const researchWork: ResearchWork[] = [];
