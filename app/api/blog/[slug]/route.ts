import { NextResponse } from 'next/server';
import { getPostBySlug } from '@/lib/mdx-utils';

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const post = await getPostBySlug(params.slug);
    return NextResponse.json(post);
  } catch (error) {
    return NextResponse.json(
      { error: 'Post not found' },
      { status: 404 }
    );
  }
}
