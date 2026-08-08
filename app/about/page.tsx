import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Me | My Portfolio',
  description: 'Learn more about my skills, background, and experience.',
};

export default function AboutPage() {
  return (
    <div>
      <h1 style={{ marginBottom: '15px' }}>About Me</h1>
      
      <p style={{ marginBottom: '15px', fontSize: '18px' }}>
        I am a Computer Science student and web developer passionate about building clean, performant, and reliable applications.
      </p>

      <h2 style={{ marginTop: '25px', marginBottom: '10px' }}>Skills & Technologies</h2>
      <ul style={{ paddingLeft: '20px' }}>
        <li style={{ marginBottom: '5px' }}>Next.js / React</li>
        <li style={{ marginBottom: '5px' }}>JavaScript / TypeScript</li>
        <li style={{ marginBottom: '5px' }}>HTML / CSS / CSS Modules</li>
        <li style={{ marginBottom: '5px' }}>Git & GitHub</li>
      </ul>
    </div>
  );
}