import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Me | My Portfolio',
  description: 'Get in touch with me for work or projects.',
};

export default function ContactPage() {
  return (
    <div>
      <h1 style={{ marginBottom: '15px' }}>Contact Me</h1>
      <p style={{ fontSize: '18px', marginBottom: '10px' }}>
        If you have any questions or want to work together, feel free to reach out!
      </p>
      <p style={{ fontSize: '16px' }}>
        <strong>Email:</strong> abdullah@example.com
      </p>
      
    </div>
  );
}