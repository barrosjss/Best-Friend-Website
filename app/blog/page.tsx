import { Metadata } from 'next';
import { BlogList } from '@/components/blog/blog-list';
import { getAllPosts } from '@/lib/mdx-utils';

export const metadata: Metadata = {
  title: 'Blog | Jesús Barros',
  description: 'Artículos y pensamientos sobre desarrollo de software, tecnología y más.',
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <div className="min-h-screen py-20 sm:py-32">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-16">
        <header className="mb-12">
          <h1 className="text-3xl sm:text-4xl font-light mb-2">Blog</h1>
          <p className="text-muted-foreground">
            Artículos y pensamientos sobre desarrollo de software, tecnología y más.
          </p>
        </header>

        <BlogList posts={posts} />
      </div>
    </div>
  );
}
