import achievements from '@/data/achievements.json';
import blog from '@/data/blog.json';
import contacts from '@/data/contacts.json';
import experience from '@/data/experience.json';
import projects from '@/data/projects.json';
import site from '@/data/site.json';
import skills from '@/data/skills.json';
import type { Achievement } from '@/types/achievement';
import type { BlogPost } from '@/types/blog';
import type { ContactInfo } from '@/types/contact';
import type { ExperienceItem } from '@/types/experience';
import type { Project } from '@/types/project';
import type { SiteInfo } from '@/types/site';
import type { SkillCategory } from '@/types/skill';

export const getSiteInfo = (): SiteInfo => site;
export const getAllProjects = (): Project[] => projects;
export const getFeaturedProjects = (): Project[] => projects.filter((p) => p.featured);
export const getHighlightedProjects = (): Project[] => projects.filter((p) => p.highlighted);
export const getProjectBySlug = (slug: string): Project | undefined => projects.find((p) => p.slug === slug);
export const getAllSkills = (): SkillCategory[] => skills;
export const getSkillsByCategory = (): SkillCategory[] => skills;
export const getExperienceItems = (): ExperienceItem[] => experience;
export const getAchievements = (): Achievement[] => achievements;
export const getPublishedBlogPosts = (): BlogPost[] =>
  blog.filter((post) => post.status === 'published');
export const getBlogPostBySlug = (slug: string): BlogPost | undefined =>
  blog.find((post) => post.slug === slug);
export const getContacts = (): ContactInfo => contacts;
