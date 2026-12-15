import site from '../../content/site.json';
import calculatorContent from '../../content/calculators.json';
import guideContent from '../../content/guides.json';
import blogContent from '../../content/blog.json';

export type ContentStatus = 'draft' | 'published' | 'archived';

export type ContentItem = {
  slug?: string;
  title?: string;
  description?: string;
  status?: ContentStatus;
  [key: string]: unknown;
};

export type ContentStore = {
  version: number;
  items: Record<string, ContentItem>;
};

export type BlogPost = ContentItem & {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  status: ContentStatus;
  publishedAt?: string;
  updatedAt?: string;
  image?: string;
  imageAlt?: string;
  sources?: { label: string; url: string }[];
  relatedTools?: string[];
  seoTitle?: string;
  seoDescription?: string;
};

export const editorialSite = site as typeof site & {
  header: { searchLabel: string; searchHref: string };
  home: Record<string, string>;
  footer: Record<string, string>;
  seo: { defaultTitle: string; defaultDescription: string; socialImage: string };
};

export const calculatorOverrides = calculatorContent as ContentStore;
export const guideOverrides = guideContent as ContentStore;
export const blogPosts = (blogContent.items || []) as BlogPost[];
export const publishedBlogPosts = blogPosts.filter((post) => post.status === 'published' && post.title && post.body);
