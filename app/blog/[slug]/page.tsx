import { Metadata } from 'next';
import { getAllPosts, getPostBySlug } from '@/lib/mdx-utils';
import BlogPostComponent from '@/components/blog/blog-post';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  try {
    const posts = await getAllPosts();
    return posts.map((post) => ({
      slug: post.slug,
    }));
  } catch (error) {
    console.error('Error generating static params:', error);
    return [];
  }
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  try {
    const posts = await getAllPosts();
    const post = posts.find(p => p.slug === params.slug);
    
    if (!post) {
      return {
        title: 'Post no encontrado',
        description: 'El artículo que buscas no existe o ha sido eliminado.',
      };
    }
    
    return {
      title: post.title,
      description: post.excerpt,
      openGraph: {
        title: post.title,
        description: post.excerpt,
        type: 'article',
        publishedTime: post.date,
      },
    };
  } catch (error) {
    console.error('Error generating metadata:', error);
    return {
      title: 'Post no encontrado',
      description: 'El artículo que buscas no existe o ha sido eliminado.',
    };
  }
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  try {
    const post = await getPostBySlug(params.slug);
    return <BlogPostComponent post={post} />;
  } catch (error) {
    notFound();
  }
}
