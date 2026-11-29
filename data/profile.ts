interface SocialLinks {
  github?: string;
  linkedin?: string;
  googleScholar?: string;
  orcid?: string;
}

interface Profile {
  name: string;
  title: string;
  headline: string;
  description: string;
  introduction: string;
  avatar: string;
  email: string;
  social: SocialLinks;
}

export const profile: Profile = {
  name: "Matin Ghasemi",

  title: "AI Engineer · MSc in Bioinformatics",

  headline:
    "Machine learning for computational biology",

  description:
    "Exploring the intersection of artificial intelligence and computational biology.",

  introduction:
    "I want to understand what a machine learning model can tell us about the biological system that produced its data. This is the question I hope to explore in my doctoral work.",

  avatar: "/images/profile.png",

  email: "itsmatinghasemi@gmail.com",

   social: {
    github: "https://github.com/matin-ghasemi",
    linkedin: "https://www.linkedin.com/in/itsmatinghasemi",
    googleScholar: "https://scholar.google.com/citations?user=0u88CnIAAAAJ&hl=en",
    orcid: "https://orcid.org/0009-0005-1500-7250"
  },
};
