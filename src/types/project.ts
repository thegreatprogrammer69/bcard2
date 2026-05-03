export type ProjectType =
  | 'Commercial Project'
  | 'Production Tool'
  | 'Production Extension'
  | 'Pet Project';

export type ProjectMetric = {
  label: string;
  value: string;
};

export type ProjectSection = {
  title: string;
  content: string[];
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  type: ProjectType;
  status: string;
  featured: boolean;
  highlighted: boolean;
  stack: string[];
  metrics: ProjectMetric[];
  links: { caseStudy?: string };
  caseStudy?: ProjectSection[];
};
