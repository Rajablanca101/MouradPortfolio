import React from "react";
import styles from "./PDFDownload.module.css";

const PDFDownload: React.FC = () => {
  const handleDownload = async () => {
    try {
      const response = await fetch("/UXFramework.pdf");
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "UXFramework.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
      alert("Download failed. Please try again or check your connection.");
    }
  };

  return (
    <div className={styles.container}>
      <button
        className={styles.downloadButton}
        onClick={handleDownload}
        type="button"
      >
        <svg
          className={styles.downloadIcon}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7,10 12,15 17,10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        <span className={styles.lightText}>Download my</span> UX-Framework-101
      </button>
    </div>
  );
};

export default PDFDownload;
