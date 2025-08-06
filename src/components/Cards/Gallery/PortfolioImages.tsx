import React, { useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./Gallery.module.css";

declare var document: Document;

interface PortfolioItem {
  id: string | number;
  title?: string;
  image: string;
  alt?: string;
  description?: string;
}

interface PortfolioImagesProps {
  item: PortfolioItem;
  onClose: () => void;
  isFavorite: boolean;
  toggleFavorite: (id: string | number) => void;
  isDarkMode: boolean;
}

const PortfolioImages = ({ item, onClose, isFavorite, toggleFavorite, isDarkMode }: PortfolioImagesProps) => {
  // WCAG FIXES: Focus management for modal accessibility
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // CRITICAL WCAG FIX: Set focus to modal when it opens
    if (closeButtonRef.current) {
      (closeButtonRef.current as any).focus();
    }

    // CRITICAL WCAG FIX: Handle Escape key to close modal
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    // CRITICAL WCAG FIX: Trap focus within modal
    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        const focusableElements = modalRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusableElements) return;
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if ((document as any).activeElement === firstElement) {
            (lastElement as any).focus();
            e.preventDefault();
          }
        } else {
          if ((document as any).activeElement === lastElement) {
            (firstElement as any).focus();
            e.preventDefault();
          }
        }
      }
    };

    (document as any).addEventListener('keydown', handleKeyDown);
    (document as any).addEventListener('keydown', handleTabKey);

    return () => {
      (document as any).removeEventListener('keydown', handleKeyDown);
      (document as any).removeEventListener('keydown', handleTabKey);
    };
  }, [onClose]);

  return (
    <div className={styles.modal} onClick={onClose}>
      <div 
        className={styles.modalContent} 
        onClick={(e) => e.stopPropagation()}
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
      >
        {/* CRITICAL WCAG FIX: Added semantic heading for modal title */}
        <h2 id="modal-title" className={styles.modalTitle}>
          {item.title || 'Portfolio Image'}
        </h2>
        
        {/* FIX #2: Added proper description text for aria-describedby */}
        <p id="modal-description" className={styles.srOnly}>
          {item.description || `Detailed view of ${item.title || 'portfolio image'}`}
        </p>
        
        {/* CRITICAL WCAG FIX: Proper button with accessible label */}
        <button 
          className={styles.closeButton} 
          onClick={onClose}
          ref={closeButtonRef}
          aria-label="Close image modal"
          type="button"
        >
          ×
        </button>
        
        {/* CRITICAL WCAG FIX: Using Next.js Image component for optimization */}
        <div className={styles.modalImageContainer}>
          <Image 
            src={item.image} 
            alt={item.alt || item.title || 'Portfolio image'} 
            className={styles.modalImage}
            width={1200}
            height={800}
            quality={90}
            priority
            style={{
              width: '100%',
              height: 'auto',
              objectFit: 'contain'
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default PortfolioImages;