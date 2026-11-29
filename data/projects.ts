export interface Project {
  id: string;
  title: string;
  problem: string;
  selected?: boolean;
  year?: number;
  contribution?: string;
  methods?: string;
  result?: string;
  links?: { label: string; href: string }[];
  figure?: { src: string; alt: string; width: number; height: number; caption: string };
}

// List academic work first. Mark individual entries for the homepage with selected.
export const projects: Project[] = [];
