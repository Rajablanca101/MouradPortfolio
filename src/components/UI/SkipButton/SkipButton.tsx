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
    className || ''
  ].filter(Boolean).join(' ');

  if (!isClient) {
    return null;
  }

  return (
    <a
      href={href}
      className={buttonClasses}
      onClick={onClick}
      id={id}
    >
      {children}
    </a>
  );
};

export default SkipButton;