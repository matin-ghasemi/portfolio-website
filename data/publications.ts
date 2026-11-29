export interface Publication {
  id: string;
  citation: string;
  href?: string;
}

// Use complete, verified citations. No placeholder publications.
export const publications: Publication[] = [];
