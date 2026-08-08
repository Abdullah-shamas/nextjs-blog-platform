import { Metadata } from 'next';
import Link from 'next/link';

type Props = {
  params: Promise<{ slug: string }>;
};

// Dynamic Metadata Function (SEO)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // Pehle params ko await karein
  const resolvedParams = await params;
  const slug = resolvedParams.slug || '';

  // Convert slug "hospital-management-system" to "HOSPITAL MANAGEMENT SYSTEM"
  const formattedTitle = slug.replace(/-/g, ' ').toUpperCase();

  return {
    title: `Project: ${formattedTitle}`,
    description: `Detailed case study about ${formattedTitle}`,
  };
}

export default function ProjectDetailPage({ params }: Props) {
  // Note: Server Components mein React 19/Next 15 use hook ya simple await params handle karta hai
  // Is basic example ke liye hum safe check lagayein ge
  return (
    <ProjectContent params={params} />
  );
}

async function ProjectContent({ params }: Props) {
  const resolvedParams = await params;
  
  return (
    <div>
      <Link href="/projects" style={{ color: 'gray', textDecoration: 'none' }}>
        ← Back to Projects
      </Link>

      <h1 style={{ marginTop: '20px', marginBottom: '10px' }}>Project Detail</h1>

      <div
        style={{
          backgroundColor: '#f9f9f9',
          border: '1px solid #ddd',
          padding: '20px',
          borderRadius: '8px',
          marginTop: '15px',
        }}
      >
        <p style={{ fontSize: '16px', marginBottom: '10px' }}>
          <strong>URL Slug Variable:</strong> <code>{resolvedParams.slug}</code>
        </p>
        <p style={{ fontSize: '16px', color: '#333' }}>
          This page was dynamically generated on the server using Next.js App Router for the project: <strong>{resolvedParams.slug}</strong>.
        </p>
      </div>
    </div>
  );
}