'use client';

import dynamic from 'next/dynamic';
import BlogAdmin from '@/components/blog/BlogAdmin';
import { blogStore } from './blog-store';

const TiptapEditor = dynamic<{ content: string; onChange: (html: string) => void }>(
  () => import('./TiptapEditor'),
  { ssr: false, loading: () => <p>Loading the editor...</p> },
);

export default function BlogsPage() {
  return <BlogAdmin store={blogStore} Editor={TiptapEditor} listLabels={{ popularSearches: 'Popular searches' }} />;
}
