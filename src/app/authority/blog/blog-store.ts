// Where LegalRecovery keeps its posts: MongoDB for the text, GridFS for the pictures.
import { getSession } from 'next-auth/react';
import type { AdminBlog, BlogStore } from '@/components/blog/BlogAdmin';

const IMAGE_PATH = '/api/blog/image/';

interface StoredImage {
  gridFsId: string;
  filename?: string;
  contentType?: string;
}

// As read from the database, by id. Saving needs the old slug, and leaves out what did not change.
const stored = new Map<string, AdminBlog>();
const uploads = new Map<string, StoredImage>(); // new pictures, by address

async function call<T>(path: string, method = 'GET', body?: object): Promise<T> {
  const response = await fetch(path, {
    method,
    ...(body && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok || !data) throw new Error(data?.error || `The server answered with error ${response.status}`);
  return data;
}

const imageAddress = (image?: StoredImage | string | null) =>
  typeof image === 'string' ? image : image?.gridFsId ? IMAGE_PATH + image.gridFsId : '';

function imageData(address?: string): StoredImage | string | null {
  if (!address) return null;
  return uploads.get(address) || (address.startsWith(IMAGE_PATH) ? { gridFsId: address.slice(IMAGE_PATH.length) } : address);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toAdminBlog(post: any): AdminBlog {
  return {
    id: String(post._id),
    title: post.title || '',
    subtitle: post.subtitleKeywords || '',
    description: post.content || '',
    date: (post.publishedAt || '').split('T')[0],
    image: imageAddress(post.coverImage),
    infographic: imageAddress(post.infographicImage),
    created: new Date(post.createdAt || post.publishedAt || 0).getTime() || 0,
    metaTitle: post.metaTitle || '',
    metaDescription: post.metaDescription || '',
    slug: post.slug || '',
    faqs: post.faqs || [],
    author: post.author || 'Anuj Anand Malik',
    references: post.references || [],
    keywords: post.keywords || [],
    imageAlt: post.imageAlt || '',
    infographicAlt: post.infographicAlt || '',
    aiAssisted: post.aiAssisted === true,
    lists: { popularSearches: post.popularSearches || [] },
  };
}

export const blogStore: BlogStore = {
  guard() {
    let watching = true;
    getSession().then((session) => {
      const role = (session?.user as { role?: string } | undefined)?.role;
      if (watching && role !== 'admin') window.location.assign('/nullify');
    });
    return () => { watching = false; };
  },

  async list() {
    const { data } = await call<{ data: unknown[] }>('/api/blog');
    const posts = data.map(toAdminBlog);
    stored.clear();
    for (const post of posts) stored.set(post.id!, post);
    return posts.sort((a, b) => b.date.localeCompare(a.date) || b.created - a.created);
  },

  load: async (blog) => blog,

  async save(blog) {
    const before = blog.id ? stored.get(blog.id) : undefined;
    const cover = imageData(blog.image);
    if (!cover || typeof cover === 'string') throw new Error('Upload the cover picture. A link to another site does not work here.');
    const data = {
      title: blog.title,
      subtitleKeywords: blog.subtitle,
      content: blog.description,
      metaTitle: blog.metaTitle,
      metaDescription: blog.metaDescription,
      author: blog.author,
      faqs: blog.faqs,
      references: blog.references,
      keywords: blog.keywords,
      imageAlt: blog.imageAlt,
      infographicAlt: blog.infographicAlt,
      aiAssisted: blog.aiAssisted,
      popularSearches: blog.lists?.popularSearches,
      ...(blog.date !== before?.date && { publishedAt: new Date(blog.date).toISOString() }),
      ...(blog.image !== before?.image && { coverImage: cover }),
      ...((blog.infographic || '') !== (before?.infographic || '') && { infographicImage: imageData(blog.infographic) }),
    };
    if (before) await call(`/api/blog/${encodeURIComponent(before.slug)}`, 'PUT', { ...data, newSlug: blog.slug });
    else await call('/api/blog', 'POST', { ...data, slug: blog.slug });
  },

  async remove(blog) {
    await call(`/api/blog/${encodeURIComponent((blog.id && stored.get(blog.id)?.slug) || blog.slug)}`, 'DELETE');
  },

  async upload(file) {
    const body = new FormData();
    body.append('file', file);
    const response = await fetch('/api/blog/upload', { method: 'POST', body });
    const data = await response.json().catch(() => null);
    if (!response.ok || !data?.gridFsId) throw new Error(data?.error || 'The picture could not be uploaded');
    const { gridFsId, filename, contentType } = data as Required<StoredImage>;
    uploads.set(IMAGE_PATH + gridFsId, { gridFsId, filename, contentType });
    return IMAGE_PATH + gridFsId;
  },

  prompts: async () => [], // this site has no prompt profiles

  headers: async () => ({}), // the sign-in cookie is sent by itself
};
