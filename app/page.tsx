import Link from 'next/link';
import { DataList } from '../components/DataList';

type Post = {
  id: number;
  title: string;
  body: string;
};

type PostsApiResponse = {
  posts: Post[];
  total: number;
  skip: number;
  limit: number;
};

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const query = (await searchParams)?.q || '';

  const fetchUrl = query
    ? `https://dummyjson.com/posts/search?q=${encodeURIComponent(query)}`
    : `https://dummyjson.com/posts?limit=10`;

  let posts: Post[] = [];

  try {
    const response = await fetch(fetchUrl, {
      cache: 'no-store',
    });

    if (response.ok) {
      const data: PostsApiResponse = await response.json();
      posts = data.posts || [];
    }
  } catch (error) {
    console.error('Failed to fetch posts:', error);
  }

  return (
    <main className="container">
      
      <div className="header">
        <h1>My Next.js Blog Platform</h1>
        <Link href="/create" className="btn-create">
          + Create Post
        </Link>
      </div>

      
      <form action="/" method="GET" className="search-form">
        <input
          type="text"
          name="q"
          defaultValue={query}
          placeholder="Search posts..."
          className="search-input"
        />
        <button type="submit" className="btn-search">
          Search
        </button>
      </form>

      <h2 className="section-title">
        {query ? `Search Results for "${query}"` : 'Latest Blog Posts'}
      </h2>

      
      <DataList<Post>
        items={posts}
        className="posts-list"
        emptyMessage="No blog posts available right now."
        renderItem={(post) => (
          <div key={post.id} className="post-card">
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <Link href={`/blog/${post.id}`} className="read-more">
              Read Full Post →
            </Link>
          </div>
        )}
      />
    </main>
  );
}