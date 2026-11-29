interface SocialLinks {
  github?: string;
  linkedin?: string;
  googleScholar?: string;
  orcid?: string;
}

interface Profile {
  name: string;
  title: string;
  education: string;
  professionalRole: string;
  headline: string;
  description: string;
  introduction: string;
  avatar: string;
  cvUrl?: string;
  email: string;
  social: SocialLinks;
}

const education = "MSc in Bioinformatics";
const professionalRole = "AI Engineer";

export const profile: Profile = {
  name: "Matin Ghasemi",

  title: `${professionalRole} · ${education}`,
  education,
  professionalRole,

  headline:
    "Machine learning for computational biology",

  description:
    "Exploring the intersection of artificial intelligence and computational biology.",

  introduction:
    "I’m an AI engineer with a master’s degree in bioinformatics. I want to understand what a machine learning model can tell us about the biological system that produced its data. I hope to explore this question in my doctoral work, drawing on my background in AI engineering and bioinformatics.",

  avatar: "/images/profile.webp",

  email: "itsmatinghasemi@gmail.com",

  // Set cvUrl to a verified public URL or a PDF in public/ when available.
  social: {
    github: "https://github.com/matin-ghasemi",
    linkedin: "https://www.linkedin.com/in/itsmatinghasemi",
    googleScholar: "https://scholar.google.com/citations?user=0u88CnIAAAAJ&hl=en",
    orcid: "https://orcid.org/0009-0005-1500-7250"
  },
};
