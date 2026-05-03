export type BlogStatus = 'draft' | 'published' | 'archived';

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  tags: string[];
  status: BlogStatus;
  content: string;
};
