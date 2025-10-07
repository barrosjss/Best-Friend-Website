import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';
import { compileMDX } from 'next-mdx-remote/rsc';
import readingTime from 'reading-time';
import 'server-only';

const postsDirectory = join(process.cwd(), 'data/blog');

interface BlogPost {
  slug: string;
  content: string;
  title: string;
  date: string;
  excerpt: string;
  readingTime: string;
}

export async function getPostBySlug(slug: string): Promise<BlogPost> {
  const realSlug = slug.replace(/\.mdx$/, '');
  const fullPath = join(postsDirectory, `${realSlug}.mdx`);
  
  try {
    const fileContents = readFileSync(fullPath, 'utf8');
    
    // Extract frontmatter manually to avoid server/client mismatch
    const frontmatterMatch = fileContents.match(/^---\n([\s\S]*?)\n---/);
    let frontmatter: Record<string, unknown> = {};
    
    if (frontmatterMatch) {
      frontmatter = frontmatterMatch[1]
        .split('\n')
        .reduce<Record<string, string>>((acc, line) => {
          const [key, ...value] = line.split(':');
          if (key && value.length > 0) {
            acc[key.trim()] = value.join(':').trim().replace(/^['"](.*)['"]$/, '$1');
          }
          return acc;
        }, {});
    }

    const content = frontmatterMatch 
      ? fileContents.slice(frontmatterMatch[0].length).trim()
      : fileContents;

    const stats = readingTime(content);

    return {
      slug: realSlug,
      content,
      title: (frontmatter?.title as string) || 'Sin título',
      date: (frontmatter?.date as string) || new Date().toISOString(),
      excerpt: (frontmatter?.excerpt as string) || '',
      readingTime: stats.text,
    };
  } catch (error) {
    console.error(`Error reading post ${slug}:`, error);
    throw new Error(`Failed to load post: ${slug}`);
  }
}

export async function getAllPosts(): Promise<Omit<BlogPost, 'content'>[]> {
  try {
    const files = readdirSync(postsDirectory).filter((file) => file.endsWith('.mdx'));
    
    const posts = await Promise.all(
      files.map(async (file) => {
        const slug = file.replace(/\.mdx$/, '');
        const post = await getPostBySlug(slug);
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { content, ...postWithoutContent } = post;
        return postWithoutContent;
      })
    );

    // Sort posts by date in descending order
    return posts.sort((a: Omit<BlogPost, 'content'>, b: Omit<BlogPost, 'content'>) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
  } catch (error) {
    console.error('Error loading blog posts:', error);
    return [];
  }
}
