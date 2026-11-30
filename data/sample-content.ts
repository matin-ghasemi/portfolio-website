import type { ResearchRecord, ProjectRecord, Publication, BackgroundEntry, ExpertiseEntry } from "./models";

// Illustrative records only; no claim that these describe the site owner's work.
export const sampleResearch: ResearchRecord[] = [
  {
    id: "example-thesis",
    kind: "thesis",
    title: "Example thesis: Learning representations of gene expression",
    summary: "An illustrative study of how learned representations could capture relationships among gene expression profiles.",
    year: 2025,
    selected: true,
    detail: true,
    abstract: "This fictional example demonstrates how a thesis abstract can introduce a biological question, a computational method and an evaluation strategy.",
    problem: "High-dimensional biological measurements can make it difficult to distinguish meaningful patterns from technical variation.",
    methods: "A sample workflow would normalize expression measurements, train a representation model and compare its embeddings with a simple baseline.",
    experiments: "Example only: use separate training and evaluation partitions and compare several preprocessing choices. No actual data or experiment is presented here.",
    contribution: "Placeholder for the researcher's personal contribution to the study design, implementation and analysis.",
    findings: "Replace this section with verified findings, appropriate uncertainty estimates and relevant figures. No measured results are claimed.",
    discussion: "Describe limitations, biological interpretation and possible directions for further study.",
    figures: [{ src: "/images/sample-workflow.svg", alt: "Illustrative workflow from expression data through preprocessing and modeling to evaluation", width: 480, height: 310, caption: "Example figure — conceptual workflow only, not an experimental result." }],
  },
  {
    id: "example-research",
    kind: "research",
    title: "Example research: Comparing biological data representations",
    summary: "A placeholder for an investigation of how alternative feature representations affect downstream biological analysis.",
    year: 2024,
  },
];

export const sampleProjects: ProjectRecord[] = [
  {
    id: "example-pipeline",
    title: "Example project: Biological data processing pipeline",
    problem: "Illustrative engineering project showing how heterogeneous biological data could be prepared for reproducible analysis.",
    selected: true,
    year: 2025,
    detail: true,
    methods: "A possible implementation would separate ingestion, validation, preprocessing and export into modular stages with configurable parameters.",
    contribution: "Placeholder for the individual engineering contribution, including implementation and testing.",
    result: "Replace with verified project outcomes and repository links. No performance improvement or completed implementation is claimed.",
  },
  {
    id: "example-dashboard",
    title: "Example project: Experiment tracking dashboard",
    problem: "A sample interface for organizing model runs, comparing evaluation metrics and documenting experiment configurations.",
    year: 2024,
    methods: "Example approach: a structured experiment log and a small visualization layer.",
    contribution: "Placeholder for the developer's contribution.",
  },
];

export const samplePublications: Publication[] = [
  { id: "example-citation", citation: "Example citation format — Author(s). (Year). Article title. Journal or conference. Replace with a verified citation." },
];

// Preview-only background details are kept apart from verified credentials.
export const sampleEducationDetails = {
  organization: "Example university (placeholder)", period: "2023–2025 (example)",
  startDate: "2023-01-01", description: "Placeholder for thesis title and relevant coursework.", sample: true,
};
export const sampleEducation: BackgroundEntry[] = [
  { id: "example-bsc", title: "Example bachelor's degree", organization: "Example institution", period: "2019–2023", startDate: "2019-01-01", sample: true },
];
export const sampleResearchExperience: BackgroundEntry[] = [
  { id: "example-research-role", title: "Example research role", organization: "Example research group", period: "2024–2025", startDate: "2024-01-01", description: "Placeholder for research responsibilities and collaboration.", sample: true },
];
export const sampleProfessionalDetails = {
  organization: "Example organization (placeholder)", period: "2025–Present (example)",
  startDate: "2025-01-01", description: "Placeholder for engineering responsibilities and documented contributions.", sample: true,
};
export const sampleExpertise: ExpertiseEntry[] = [
  { title: "Programming", description: "Example: Python, SQL, Git" },
  { title: "Machine learning", description: "Example: model evaluation, deep learning, reproducible experiments" },
  { title: "Bioinformatics", description: "Example: biological data processing and exploratory analysis" },
];
