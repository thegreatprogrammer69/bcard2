export type CaseStudySection = {
  title: string;
  content: string;
};

export type Project = {
  slug: string;
  title: string;
  type: string;
  description: string;
  longDescription: string;
  techStack: string[];
  status: string;
  metrics: string[];
  featured: boolean;
  highlighted: boolean;
  hasCaseStudy: boolean;
  gallery: string[];
  caseStudySections?: CaseStudySection[];
  relatedSkills?: string[];
};
