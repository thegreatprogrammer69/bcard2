import achievements from '@/data/achievements.json';
import blog from '@/data/blog.json';
import contacts from '@/data/contacts.json';
import experience from '@/data/experience.json';
import projects from '@/data/projects.json';
import site from '@/data/site.json';
import skills from '@/data/skills.json';
import type { Achievement } from '@/types/achievement';
import type { BlogPost } from '@/types/blog';
import type { Contacts } from '@/types/contact';
import type { ExperienceItem } from '@/types/experience';
import type { Project } from '@/types/project';
import type { SiteInfo } from '@/types/site';
import type { SkillCategory } from '@/types/skill';

export const getSiteInfo = () => site as SiteInfo;
export const getAllProjects = () => projects as Project[];
export const getFeaturedProjects = () => getAllProjects().filter((item) => item.featured);
export const getHighlightedProjects = () => getAllProjects().filter((item) => item.highlighted);
export const getProjectBySlug = (slug: string) => getAllProjects().find((item) => item.slug === slug);
export const getAllSkills = () => skills as SkillCategory[];
export const getSkillsByCategory = () => getAllSkills();
export const getExperienceItems = () => experience as ExperienceItem[];
export const getAchievements = () => achievements as Achievement[];
export const getPublishedBlogPosts = () =>
  (blog as BlogPost[]).filter((post) => post.status === 'published');
export const getBlogPostBySlug = (slug: string) =>
  (blog as BlogPost[]).find((post) => post.slug === slug);
export const getContacts = () => contacts as Contacts;
