export type BlogStatus = 'draft' | 'published' | 'archived';

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  status: BlogStatus;
  publishedAt: string;
  tags: string[];
  content: string;
};
