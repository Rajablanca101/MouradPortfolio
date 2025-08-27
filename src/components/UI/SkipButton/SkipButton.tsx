import React, { useState, useEffect } from 'react';
import styles from './SkipButton.module.css';

interface SkipButtonProps {
  href: string;
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  id?: string;
  className?: string;
}

const SkipButton: React.FC<SkipButtonProps> = ({ 
  href, 
  children, 
  onClick, 
  id, 
  className 
}) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const buttonClasses = [
    styles.skipContent,
    'skipContent', // Add global class directly
    className || ''
  ].filter(Boolean).join(' ');

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    console.log("SkipButton handleClick called, href:", href);
    
    // Call custom onClick if provided
    if (onClick) {
      console.log("Calling custom onClick handler");
      onClick(e);
    }

    // If the default behavior wasn't prevented, handle the navigation
    console.log("e.defaultPrevented:", e.defaultPrevented);
    if (!e.defaultPrevented) {
      console.log("Default not prevented, SkipButton handling navigation");
      e.preventDefault();
      
      // Extract the hash from href
      const targetId = href.startsWith('#') ? href.substring(1) : href;
      const targetElement = document.getElementById(targetId);
      
      console.log("SkipButton targeting element:", targetId, targetElement);
      
      if (targetElement) {
        // Focus and scroll to the target element
        targetElement.focus();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        console.log("SkipButton focused element:", targetElement);
      }
    } else {
      console.log("Default was prevented, SkipButton not handling navigation");
    }
  };

  if (!isClient) {
    return null;
  }

  return (
    <a
      href={href}
      className={buttonClasses}
      onClick={handleClick}
      id={id}
    >
      {children}
    </a>
  );
};

export default SkipButton;