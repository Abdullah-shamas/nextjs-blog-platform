import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects | My Portfolio',
  description: 'Explore my web development projects and case studies.',
};

export default function ProjectsPage() {
  
  const myProjects = [
    { slug: 'hospital-management-system', title: 'Hospital Management System' },
    { slug: 'ecommerce-storefront', title: 'E-Commerce Storefront' },
    { slug: 'sentinet-threat-defense', title: 'SentiNet Threat Defense' },
  ];

  return (
    <div>
      <h1 style={{ marginBottom: '15px' }}>My Projects</h1>
      <p style={{ marginBottom: '25px', fontSize: '18px' }}>
        Click on any project below to view its dynamic case study details.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {myProjects.map((project) => (
          <div
            key={project.slug}
            style={{
              border: '1px solid #ccc',
              padding: '20px',
              borderRadius: '6px',
            }}
          >
            <h2 style={{ fontSize: '20px', marginBottom: '8px' }}>{project.title}</h2>
            <Link
              href={`/projects/${project.slug}`}
              style={{ color: 'blue', textDecoration: 'underline' }}
            >
              View Details →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}