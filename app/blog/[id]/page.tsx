import Link from 'next/link';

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


export async function generateStaticParams() {
  const res = await fetch('https://dummyjson.com/posts?limit=10');
  const data = await res.json();

  return data.posts.map((post: { id: number }) => ({
    id: post.id.toString(),
  }));
}


export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  
  const response = await fetch(`https://dummyjson.com/posts/${id}`, {
    cache: 'force-cache',
  });

  const post: Post = await response.json();

  return (
    <main className="container">
      
      <Link href="/" className="btn-back">
        ← Back to All Posts
      </Link>

      <article className="post-detail-card">
        <h1 className="post-detail-title">{post.title}</h1>

        <p className="post-detail-body">{post.body}</p>

       
        {post.tags && (
          <div className="tags-container">
            {post.tags.map((tag) => (
              <span key={tag} className="tag-badge">
                #{tag}
              </span>
            ))}
          </div>
        )}

        
        {post.reactions && (
          <div className="post-footer">
            <span>👍 {post.reactions.likes} Likes</span>
            <span style={{ marginLeft: '15px' }}>
              👎 {post.reactions.dislikes} Dislikes
            </span>
          </div>
        )}
      </article>
    </main>
  );
}