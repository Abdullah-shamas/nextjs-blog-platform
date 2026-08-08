import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1 style={{ fontSize: '48px', marginBottom: '10px' }}>404</h1>
      <h2>Page Not Found</h2>
      <p style={{ margin: '15px 0' }}>The page you are looking for does not exist.</p>
      <Link href="/" style={{ color: 'blue', textDecoration: 'underline' }}>
        Return Home
      </Link>
    </div>
  );
}