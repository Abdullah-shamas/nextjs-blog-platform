import { Metadata } from 'next';
import Link from 'next/link';

// SEO Metadata (Browser tab & Google search title)
export const metadata: Metadata = {
  title: 'Home | My Portfolio',
  description: 'Welcome to my official developer portfolio website.',
};

export default function HomePage() {
  return (
    <div>
      <h1 style={{ marginBottom: '15px' }}>Hi, I am a Web Developer</h1>
      
      <p style={{ marginBottom: '20px', fontSize: '18px' }}>
        Welcome to my portfolio! I build modern, fast, and scalable web applications using Next.js and React.
      </p>

      <div style={{ marginTop: '30px' }}>
        <h2 style={{ marginBottom: '10px' }}>Quick Links</h2>
        <ul>
          <li style={{ marginBottom: '8px' }}>
            <Link href="/about">Learn more About Me</Link>
          </li>
          <li style={{ marginBottom: '8px' }}>
            <Link href="/projects">Check out my Projects</Link>
          </li>
          <li style={{ marginBottom: '8px' }}>
            <Link href="/contact">Get in Touch</Link>
          </li>
        </ul>
      </div>
    </div>
  );
}