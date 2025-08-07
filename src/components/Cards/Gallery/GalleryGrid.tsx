import React from "react";
import styles from "./Gallery.module.css";

const GalleryGrid = ({ items, activeTab, favorites, toggleFavorite, onItemSelect, isDarkMode }) => {
  const filteredItems = items.filter(
    (item) => item.category.toLowerCase() === activeTab.toLowerCase()
  );

  // WCAG FIXES: Handle keyboard navigation for gallery items
  const handleItemKeyDown = (event, item) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onItemSelect(item);
    }
  };

  return (
    <div className={styles.portfolioGallery}>
      {filteredItems.length > 0 ? (
        filteredItems.map((item) => (
          <div 
            key={item.id} 
            className={styles.galleryItem}
            onClick={() => onItemSelect(item)}
            onKeyDown={(e) => handleItemKeyDown(e, item)}
            role="button"
            tabIndex={0}
            aria-label={`View ${item.title || 'portfolio item'} - ${item.description || 'Crafted with attention to detail'}`}
          >
            {/* CRITICAL WCAG FIX: Added proper alt text for images */}
            <img
              src={item.image}
              alt={`${item.title || 'Portfolio item'} - ${activeTab} design showing ${item.description || 'creative work'}`}
              role="img"
            />
            <div className={styles.logoOverlay} aria-hidden="true" />
            
            {/* CRITICAL WCAG FIX: Made text elements semantic and accessible */}
            <h3 className={styles.itemTitle} aria-hidden="true">
              {item.title || "Untitled"}
            </h3>
            <p className={styles.itemDescription} aria-hidden="true">
              {item.description || "Crafted with attention to detail"}
            </p>
          </div>
        ))
      ) : (
        /* CRITICAL WCAG FIX: Added proper ARIA role and better messaging */
        <div 
          className={styles.noResults}
          role="status"
          aria-live="polite"
        >
          <p>No items available for the {activeTab} category.</p>
        </div>
      )}
    </div>
  );
};

export default GalleryGrid;