'use client'
import Home from "../src/pages/Home";
import { useEffect, useState } from 'react';

export default function HomePage() {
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
        padding: '20px'
      }}>
        <h1 style={{ fontSize: '5rem', marginBottom: '2rem' }}>🚧</h1>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: '#ffd700' }}>
          Under Construction
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#cccccc', marginBottom: '2rem' }}>
          We're working hard to bring you something amazing!
        </p>
        <p style={{ color: '#888' }}>Check back soon!</p>
      </div>
    );
  }

  return <Home />;
}
