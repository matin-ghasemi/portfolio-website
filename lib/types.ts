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
export interface DatedRecord { period?: string; startDate?: string; year?: number }
export interface ProjectCover { src: string; alt: string; caption?: string }
export interface WorkRecord extends DraftRecord, DatedRecord {
  kind?: "thesis" | "research" | "engineering" | "personal";
  academicSelected?: boolean;
  cover?: ProjectCover;
  contribution?: string;
  legacyResearchRoute?: boolean;
  tags?: string[];
  stack?: string[];
  id: string;
  title: string;
  summary: string;
  selected?: boolean;
  links?: ResourceLink[];
  article?: ArticleBlock[];
}
export interface Publication extends DraftRecord { id: string; type: string; title: string; venue: string; authors: string[]; year: number; href: string; relatedProjectId?: string; summary?: string; contribution?: string; links?: ResourceLink[] }
export interface WorkReference { collection: WorkCollection; id: string }
export type ResearchExperience = BackgroundEntry;
export interface BackgroundEntry extends DraftRecord, DatedRecord {
  type?: string; selected?: boolean; links?: ResourceLink[]; relatedWork?: WorkReference[]; scope?: "academic" | "professional";
  id: string; title: string; organization?: string; description?: string;
  location?: string; gpa?: string; thesisTitle?: string; coursework?: string[]; note?: string;
  sampleDetails?: boolean;
}
export interface ExpertiseEntry extends DraftRecord { title: string; items: string[]; description?: string; relatedWork?: WorkReference[] }
export interface ResearchInterest extends DraftRecord { id: string; title: string; description: string; question?: string; link?: ResourceLink }
export interface Profile {
  contactText: string;
  name: string; title: string; education: string; professionalRole: string;
  description: string; introduction: string; avatar: string; cvUrl?: string; cvDraft?: boolean; email: string;
  social: { github?: string; linkedin?: string; googleScholar?: string; orcid?: string };
}
export interface Content {
  preview: boolean;
  profile: Profile;
  pages: Record<"academic" | "projects" | "experience", { title: string; description: string }>;
  interests: ResearchInterest[];
  projects: WorkRecord[];
  publications: Publication[];
  background: {
    education: BackgroundEntry[]; researchExperience: ResearchExperience[];
    experience: BackgroundEntry[]; skills: ExpertiseEntry[];
    awards: BackgroundEntry[]; certifications: BackgroundEntry[]; academicActivities: BackgroundEntry[];
    teachingExperience: BackgroundEntry[]; presentations: BackgroundEntry[]; otherAcademicActivities: BackgroundEntry[];
  };
}

export type WorkCollection = "projects";
export type NavigationItem = { label: string; href: string; kind: "page" | "document" };
