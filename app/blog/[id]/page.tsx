import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DataList } from '../../../components/DataList';
import { CommentForm } from '../../../components/CommentForm';

type Comment = {
  id: number;
  body: string;
  user: {
    id: number;
    username: string;
    fullName: string;
  };
};

type Post = {
  id: number;
  title: string;
  body: string;
  tags: string[];
  reactions: {
    likes: number;
    dislikes: number;
  };
};

type CommentsResponse = {
  comments: Comment[];
};

export async function generateStaticParams() {
  try {
    const res = await fetch('https://dummyjson.com/posts?limit=10');
    const data = await res.json();
    return data.posts.map((post: { id: number }) => ({
      id: post.id.toString(),
    }));
  } catch {
    return [];
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let post: Post | null = null;
  let comments: Comment[] = [];

  try {
    const [postRes, commentsRes] = await Promise.all([
      fetch(`https://dummyjson.com/posts/${id}`, { cache: 'no-store' }),
      fetch(`https://dummyjson.com/posts/${id}/comments`, { cache: 'no-store' }),
    ]);

    if (!postRes.ok) notFound();

    post = await postRes.json();
    if (commentsRes.ok) {
      const commData: CommentsResponse = await commentsRes.json();
      comments = commData.comments || [];
    }
  } catch {
    notFound();
  }

  if (!post) notFound();

  return (
    <main className="container">
      <Link href="/" className="btn-back">
        ← Back to All Posts
      </Link>

      <article className="post-detail-card">
        <h1>{post.title}</h1>
        <p className="detail-body">{post.body}</p>

        <div className="meta-section">
          <strong>Tags:</strong>
          <div className="tags-container">
            {post.tags.map((tag) => (
              <span key={tag} className="tag-badge">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        <div className="reactions">
          <span>👍 {post.reactions.likes}</span>
          <span>👎 {post.reactions.dislikes}</span>
        </div>
      </article>

      
      <section className="comments-section">
        <h2>Comments ({comments.length})</h2>

        <DataList<Comment>
          items={comments}
          className="comments-list"
          emptyMessage="No comments yet. Be the first to comment!"
          renderItem={(c) => (
            <div key={c.id} className="comment-card">
              <strong>@{c.user.username}</strong>
              <p>{c.body}</p>
            </div>
          )}
        />

        
        <CommentForm postId={Number(id)} />
      </section>
    </main>
  );
}