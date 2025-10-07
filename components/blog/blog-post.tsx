import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import type { BlogPost } from '@/types/blog';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { components } from '@/components/mdx-components';

export default function BlogPost({ post }: { post: BlogPost }) {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-light mb-2">{post.title}</h1>
        <div className="flex items-center text-sm text-muted-foreground space-x-4">
          <time dateTime={post.date}>
            {format(new Date(post.date), 'd MMMM yyyy', { locale: es })}
          </time>
          <span>•</span>
          <span>{post.readingTime}</span>
        </div>
      </header>

      <div className="prose prose-invert max-w-none">
        <MDXRemote 
          source={post.content}
          components={components}
        />
      </div>
    </article>
  );
}
