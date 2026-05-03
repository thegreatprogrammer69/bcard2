export type BlogStatus = 'draft' | 'published' | 'archived';

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  tags: string[];
  date: string;
  status: BlogStatus;
  content: string;
};
