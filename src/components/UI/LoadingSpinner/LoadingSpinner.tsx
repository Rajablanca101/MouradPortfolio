import React from 'react';
import styles from './LoadingSpinner.module.css';

interface LoadingSpinnerProps {
  height?: string;
  message?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  height = '400px',
  message = 'Loading...'
}) => {
  return (
    <div 
      className={styles.container} 
      style={{ height }}
      role="status"
      aria-label={message}
    >
      <div className={styles.spinner} />
      <span className={styles.visuallyHidden}>{message}</span>
    </div>
  );
};

export default LoadingSpinner;