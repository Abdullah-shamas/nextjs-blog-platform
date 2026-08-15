import Link from 'next/link';

type Post = {
  id: number;
  title: string;
  body: string;
};

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const query = (await searchParams)?.q || '';

  const fetchUrl = query
    ? `https://dummyjson.com/posts/search?q=${query}`
    : `https://dummyjson.com/posts?limit=10`;

  let posts: Post[] = [];

  try {
    const response = await fetch(fetchUrl, {
      cache: 'no-store',
    });

    if (response.ok) {
      const data = await response.json();
      posts = data.posts || [];
    }
  } catch (error) {
    console.error('Failed to fetch posts:', error);
  }

  return (
    <main className="container">
      {/* Header */}
      <div className="header">
        <h1>My Next.js Blog Platform</h1>
        <Link href="/create" className="btn-create">
          + Create Post
        </Link>
      </div>

      {/* SEARCH FORM */}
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

      {/* Posts List */}
      <div className="posts-list">
        {posts.length > 0 ? (
          posts.map((post) => (
            <div key={post.id} className="post-card">
              <h3>{post.title}</h3>
              <p>{post.body}</p>
              <Link href={`/blog/${post.id}`} className="read-more">
                Read Full Post →
              </Link>
            </div>
          ))
        ) : (
          <p className="no-results">No posts available right now.</p>
        )}
      </div>
    </main>
  );
}