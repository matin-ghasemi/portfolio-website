
interface SocialLinks {
  github?: string;
  linkedin?: string;
  googleScholar?: string;
  orcid?: string;
}

interface Profile {
  name: string;
  title: string;
  description: string;
  email: string;
  social: SocialLinks;
}

export const profile: Profile = {
  name: "Matin Ghasemi",

  title: "AI Engineer & Bioinformatics",

  description:
    "Exploring the intersection of artificial intelligence and computational biology.",

  email: "itsmatinghasemi@gmail.com",

  social: {
    github: "https://github.com/matin-ghasemi",
    linkedin: "https://www.linkedin.com/in/itsmatinghasemi",
    googleScholar: "https://scholar.google.com/citations?user=0u88CnIAAAAJ&hl=en",
    orcid: "https://orcid.org/0009-0005-1500-7250"
  },
};
