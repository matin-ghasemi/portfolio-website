export interface ResourceLink { label: string; href: string }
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
export interface DatedRecord { period?: string; startDate?: string; year?: number }
export interface ProjectCover { src: string; alt: string; caption?: string }
export interface WorkRecord extends DatedRecord {
  kind?: "thesis" | "research" | "engineering" | "personal";
  cover?: ProjectCover;
  contribution?: string;
  tags?: string[];
  stack?: string[];
  id: string;
  title: string;
  summary: string;
  selected?: boolean;
  links?: ResourceLink[];
  article?: ArticleBlock[];
}
export interface Publication { id: string; type?: string; status?: string; title: string; venue: string; authors: string[]; year: number; href: string }
export interface ResearchInterest { id: string; title: string; description: string }
export interface BackgroundEntry extends DatedRecord {
  type?: string; relatedProjectIds?: string[];
  isEducation?: boolean;
  id: string; title: string; organization?: string; description?: string;
  location?: string;
}
export interface Profile {
  name: string;
  description: string; introduction: string; researchInterestsDescription: string; researchInterests: ResearchInterest[]; avatar?: string; cvUrl?: string; email: string;
  social: { github?: string; linkedin?: string; googleScholar?: string };
}
export interface Content {
  profile: Profile;
  pages: { projects: { title: string; description: string } };
  projects: WorkRecord[];
  publications: Publication[];
  background: {
    education: BackgroundEntry[]; experience: BackgroundEntry[];
    teachingExperience: BackgroundEntry[]; otherActivities: BackgroundEntry[];
  };
}

export type NavigationItem = { label: string; href: string; kind: "page" | "document" };
