export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  readingTime: string;
}

export interface BlogPostListProps {
  posts: Omit<BlogPost, 'content'>[];
}

export interface BlogPostProps {
  post: BlogPost;
}
