export interface ResourceLink { label: string; href: string }
export interface DraftRecord { draft?: boolean }
export type InlineToken =
  | { kind: "text" | "bold" | "italic" | "code"; text: string }
  | { kind: "link"; text: string; href: string };
export type ArticleBlock =
  | { kind: "heading"; level: number; id: string; text: string }
  | { kind: "paragraph" | "quote"; content: InlineToken[] }
  | { kind: "list"; ordered: boolean; start: number; items: InlineToken[][] }
  | { kind: "code"; language: string; text: string }
  | { kind: "image"; src: string; alt: string; caption: string }
  | { kind: "table"; header: InlineToken[][]; rows: InlineToken[][][] };
export interface WorkRecord extends DraftRecord {
  id: string;
  title: string;
  summary: string;
  year?: number;
  selected?: boolean;
  links?: ResourceLink[];
  article?: ArticleBlock[];
}
export interface ResearchRecord extends WorkRecord { kind: "thesis" | "research" }
export type ProjectRecord = WorkRecord;
export interface Publication extends DraftRecord { id: string; citation: string; year?: number; href?: string }
export interface BackgroundEntry extends DraftRecord {
  id: string; title: string; organization?: string; period?: string; startDate?: string; description?: string;
}
export interface ExpertiseEntry extends DraftRecord { title: string; description: string }
export interface ResearchInterest extends DraftRecord { id: string; title: string; description: string; question?: string; link?: ResourceLink }
export interface Profile {
  name: string; title: string; education: string; professionalRole: string;
  description: string; introduction: string; avatar: string; cvUrl?: string; email: string;
  social: { github?: string; linkedin?: string; googleScholar?: string; orcid?: string };
}
export interface Content {
  preview: boolean;
  profile: Profile;
  pages: Record<"research" | "projects" | "background", { title: string; description: string }>;
  interests: ResearchInterest[];
  research: ResearchRecord[];
  projects: ProjectRecord[];
  publications: Publication[];
  background: {
    education: BackgroundEntry[]; researchExperience: BackgroundEntry[];
    professionalExperience: BackgroundEntry[]; technicalExpertise: ExpertiseEntry[];
    qualifications: BackgroundEntry[];
  };
}

export type WorkCollection = "research" | "projects";
export type NavigationItem = { label: string; href: string; kind: "page" | "document" };
