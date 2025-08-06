'use client'
import { useEffect, useState } from 'react';

export default function HostnameChecker({ children }: { children: React.ReactNode }) {
  const [showUnderConstruction, setShowUnderConstruction] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const [showText, setShowText] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [logoKey, setLogoKey] = useState(0);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hostname = window.location.hostname;
      if (hostname.includes('mourad-portfolio.com')) {
        setShowUnderConstruction(true);
      }
    }
  }, []);

  // Logo animation timer - same as header
  useEffect(() => {
    if (!showUnderConstruction) return;

    const logoTimer = setTimeout(() => {
      setShowLogo(true);
    }, 100);

    const textTimer = setTimeout(() => {
      setShowText(true);
    }, 3000);

    const fadeOutTimer = setTimeout(() => {
      setFadeOut(true);
    }, 14000);

    const reloadTimer = setTimeout(() => {
      setShowLogo(false);
      setShowText(false);
      setFadeOut(false);
      setLogoKey((prev) => prev + 1);

      setTimeout(() => {
        setShowLogo(true);
        setTimeout(() => {
          setShowText(true);
        }, 3000);
      }, 100);
    }, 15000);

    return () => {
      clearTimeout(logoTimer);
      clearTimeout(textTimer);
      clearTimeout(fadeOutTimer);
      clearTimeout(reloadTimer);
    };
  }, [logoKey, showUnderConstruction]);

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
        {/* Animated SVG Logo with Text */}
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          marginBottom: '3rem',
          gap: '0.5rem'
        }}>
          <div style={{ width: '200px', height: '120px' }}>
            <object
              key={logoKey}
              type="image/svg+xml"
              data="/images/logo/mourad-logo.svg"
              style={{
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                opacity: showLogo ? 1 : 0,
                transform: showLogo ? 'scale(1)' : 'scale(0.8)',
                transition: 'opacity 0.6s ease-in-out, transform 0.6s ease-in-out',
                animation: fadeOut ? 'fadeOutLogo 0.6s cubic-bezier(0.4, 0, 1, 1) forwards' : undefined
              }}
              aria-label="Mourad Portfolio Animated Logo"
            >
              {/* Fallback if SVG doesn't load */}
              <div style={{ fontSize: '4rem', color: '#ffd700' }}>M</div>
            </object>
          </div>
          
          {/* Animated Portfolio Text */}
          <span
            style={{
              fontSize: '1.1rem',
              letterSpacing: '1px',
              fontWeight: 600,
              textTransform: 'uppercase',
              opacity: showText ? 1 : 0,
              visibility: showText ? 'visible' : 'hidden',
              background: 'linear-gradient(90deg, #0e0a44, rgba(255, 255, 255, 0.8), #0e0a44)',
              backgroundRepeat: 'no-repeat',
              backgroundSize: '80%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              backgroundPosition: showText ? '500%' : '-500%',
              transition: 'opacity 0.6s ease-in, visibility 0.6s ease-in, background-position 3s linear 0.6s',
              animation: fadeOut ? 'fadeOutText 0.6s cubic-bezier(0.4, 0, 1, 1) forwards' : undefined
            }}
          >
            MOURAD PORTFOLIO
          </span>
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
          
          @keyframes fadeOutLogo {
            0% {
              opacity: 1;
              transform: scale(1) rotateY(0deg);
            }
            30% {
              opacity: 0.7;
              transform: scale(0.98) rotateY(30deg);
            }
            60% {
              opacity: 0.3;
              transform: scale(0.95) rotateY(60deg);
            }
            100% {
              opacity: 0;
              transform: scale(0.9) rotateY(90deg);
            }
          }
          
          @keyframes fadeOutText {
            0% {
              opacity: 1;
              transform: translateY(0);
            }
            50% {
              opacity: 0.5;
              transform: translateY(2px);
            }
            100% {
              opacity: 0;
              visibility: hidden;
              transform: translateY(5px);
            }
          }
        `}} />
      </div>
    );
  }

  return <>{children}</>;
}