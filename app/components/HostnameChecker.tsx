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
        {/* Animated SVG Logo */}
        <div style={{ marginBottom: '2rem', width: '200px', height: '120px' }}>
          <object
            type="image/svg+xml"
            data="/images/logo/mourad-logo.svg"
            style={{
              width: '100%',
              height: '100%',
              pointerEvents: 'none'
            }}
            aria-label="Mourad Portfolio Animated Logo"
          >
            {/* Fallback if SVG doesn't load */}
            <div style={{ fontSize: '4rem', color: '#ffd700' }}>M</div>
          </object>
        </div>
        
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: '#ffd700' }}>
          Coming Soon
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#cccccc', marginBottom: '2rem', maxWidth: '600px' }}>
          We're working hard to bring you something amazing. 
          Our website will be launching soon!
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
            width: '75%',
            backgroundColor: '#ffd700',
            animation: 'pulse 2s ease-in-out infinite'
          }} />
        </div>
        <p style={{ color: '#888' }}>Stay tuned!</p>
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.7; }
          }
        `}} />
      </div>
    );
  }

  return <>{children}</>;
}