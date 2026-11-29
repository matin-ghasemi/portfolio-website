export interface Project {
  id: string;
  title: string;
  problem: string;
  selected?: boolean;
  /** Set only when the matching static detail route exists. */
  detailHref?: `/projects/${string}`;
  year?: number;
  contribution?: string;
  methods?: string;
  result?: string;
  links?: { label: string; href: string }[];
  figure?: { src: string; alt: string; width: number; height: number; caption: string };
}

// Technical work and implementations. Mark individual entries for Home with selected.
export const projects: Project[] = [];
