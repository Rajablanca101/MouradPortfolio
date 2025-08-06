'use client'
import { useAnimation } from '../../contexts/AnimationContext';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import accessibilityIcon from './one.png'; // Your accessibility icon
import personStretchingIcon from './two.png'; // Your person stretching icon

declare const document: any;
declare const MutationObserver: any;
declare interface HTMLElement {
  style: any;
  classList: any;
}


const AnimationToggle = () => {
  const { isPaused, toggle } = useAnimation();
  
  // Track dark mode state
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // Listen for theme changes
  useEffect(() => {
    // Set initial state
    setIsDarkMode((document.body as any).classList.contains('dark-mode'));
    
    const observer = new MutationObserver(() => {
      setIsDarkMode((document.body as any).classList.contains('dark-mode'));
    });
    
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['class']
    });
    
    return () => observer.disconnect();
  }, []);
  
  return (
    <div
      style={{
        position: 'fixed',
        bottom: '20px',
        left: '20px',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        // Prevent this from being paused
        animationPlayState: 'running !important',
        transitionProperty: 'all !important'
      }}
    >
      <div
        style={{
          fontSize: '14px',
          fontWeight: '600',
          color: isDarkMode ? 'white' : 'black',
          textAlign: 'center',
          marginBottom: '4px'
        }}
      >
        {isPaused ? (
          <>
            Enable<br />
            Animations
          </>
        ) : (
          <>
            Disable<br />
            Animations
          </>
        )}
      </div>
      
      <Image 
        src={isPaused ? personStretchingIcon : accessibilityIcon}
        alt={isPaused ? 'Enable animations' : 'Disable animations'}
        width={48}
        height={48}
        onClick={toggle}
        style={{
          borderRadius: '50%',
          cursor: 'pointer',
          transition: 'all 0.3s ease'
        }}
        onMouseOver={(e) => {
          const target = e.target as unknown as HTMLElement;
          target.style.transform = 'translateY(-2px) scale(1.1)';
        }}
        onMouseOut={(e) => {
          const target = e.target as unknown as HTMLElement;
          target.style.transform = 'translateY(0) scale(1)';
        }}
        title={isPaused ? 'Enable animations (accessibility mode off)' : 'Disable animations (accessibility mode on)'}
      />
    </div>
  );
};

export default AnimationToggle;