export type ProjectCaseSection = {
  title: string;
  content: string[];
};

export type Project = {
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  type: string;
  status: string;
  featured: boolean;
  highlighted: boolean;
  hasCaseStudy: boolean;
  techStack: string[];
  metrics: string[];
  relatedSkills: string[];
  gallery: string[];
  caseStudy?: ProjectCaseSection[];
};
