'use client'
import { useEffect, useState } from 'react';

export default function HostnameChecker({ children }: { children: React.ReactNode }) {
  const [showUnderConstruction, setShowUnderConstruction] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hostname = window.location.hostname;
      if (hostname.includes('mourad-portfolio.com')) {
        setShowUnderConstruction(true);
      }
    }
  }, []);

  if (showUnderConstruction) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        backgroundColor: '#1a1a1a',
        color: '#ffffff',
        textAlign: 'center',
        padding: '20px',
        fontFamily: 'Arial, sans-serif'
      }}>
        <h1 style={{ fontSize: '5rem', marginBottom: '2rem' }}>🚧</h1>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: '#ffd700' }}>
          Under Construction
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#cccccc', marginBottom: '2rem', maxWidth: '600px' }}>
          We're working hard to bring you something amazing. 
          Our website is currently under construction and will be launching soon!
        </p>
        <div style={{
          width: '300px',
          height: '20px',
          backgroundColor: '#333',
          borderRadius: '10px',
          overflow: 'hidden',
          margin: '2rem 0'
        }}>
          <div style={{
            height: '100%',
            width: '65%',
            backgroundColor: '#ffd700'
          }} />
        </div>
        <p style={{ color: '#888' }}>Expected launch: Coming Soon</p>
      </div>
    );
  }

  return <>{children}</>;
}