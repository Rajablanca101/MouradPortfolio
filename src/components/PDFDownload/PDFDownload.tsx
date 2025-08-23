import React from 'react';
import styles from './PDFDownload.module.css';

const PDFDownload: React.FC = () => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/UXFramework.pdf';
    link.download = 'UXFramework.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={styles.container}>
      <button 
        className={styles.downloadButton}
        onClick={handleDownload}
        type="button"
      >
        Download my UX Framework 101
      </button>
    </div>
  );
};

export default PDFDownload;