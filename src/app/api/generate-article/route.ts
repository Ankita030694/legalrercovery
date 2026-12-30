import { requireAdmin } from '@/lib/admin-auth';
import { draftResponse } from '@/lib/blog-api';
import { getDbAndBucket } from '@/lib/mongodb';

// Research, writing and the fact check together take about two and a half minutes
export const maxDuration = 300;

async function getLivePosts() {
  const { db } = await getDbAndBucket('fs');
  const posts = await db.collection('blogs').find({}, { projection: { title: 1, slug: 1 } }).toArray();
  return posts.filter((post) => post.title && post.slug).map((post) => ({ url: `/blog/${post.slug}`, title: String(post.title) }));
}

export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const body = await request.json().catch(() => ({}));
  return draftResponse(body.primaryKeyword, { posts: getLivePosts });
}
