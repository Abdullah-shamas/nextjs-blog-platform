'use client'; 

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div style={{ padding: '40px', textAlign: 'center', color: 'red' }}>
      <h2>Something went wrong!</h2>
      <p style={{ margin: '10px 0' }}>{error.message}</p>
      <button
        onClick={() => reset()}
        style={{
          padding: '8px 16px',
          cursor: 'pointer',
          backgroundColor: 'black',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
        }}
      >
        Try Again
      </button>
    </div>
  );
}