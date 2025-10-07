import Link from 'next/link';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { BlogPostListProps } from '@/types/blog';

export function BlogList({ posts }: BlogPostListProps) {
  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No hay artículos publicados aún.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {posts.map((post) => (
        <article key={post.slug} className="group">
          <Link href={`/blog/${post.slug}`}>
            <div className="space-y-2">
              <h2 className="text-2xl font-medium text-foreground group-hover:text-primary transition-colors">
                {post.title}
              </h2>
              <div className="flex items-center text-sm text-muted-foreground space-x-4">
                <time dateTime={post.date}>
                  {format(new Date(post.date), 'd MMMM yyyy', { locale: es })}
                </time>
                <span>•</span>
                <span>{post.readingTime}</span>
              </div>
              <p className="text-muted-foreground mt-2">{post.excerpt}</p>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
