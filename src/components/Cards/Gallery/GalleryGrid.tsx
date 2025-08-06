import React from "react";
import Image from "next/image";
import styles from "./Gallery.module.css";

interface GalleryItem {
  id: string | number;
  title?: string;
  image: string;
  alt?: string;
  description?: string;
  category: string;
}

interface GalleryGridProps {
  items: GalleryItem[];
  activeTab: string;
  favorites: Set<string | number>;
  toggleFavorite: (id: string | number) => void;
  onItemSelect: (item: GalleryItem) => void;
  isDarkMode: boolean;
}

const GalleryGrid = ({
  items,
  activeTab,
  favorites,
  toggleFavorite,
  onItemSelect,
  isDarkMode
}: GalleryGridProps) => {
  // Filter items based on active tab
  const filteredItems = items.filter(item => 
    item.category === activeTab || 
    (activeTab === "User" && item.category === "User") ||
    (activeTab === "Wireframe" && item.category === "Wireframe") ||
    (activeTab === "Mockup" && item.category === "Mockup")
  );

  return (
    <div className={styles.galleryGrid}>
      {filteredItems.map((item) => (
        <div
          key={item.id}
          className={`${styles.galleryItem} ${isDarkMode ? styles.darkMode : ""}`}
          onClick={() => onItemSelect(item)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onItemSelect(item);
            }
          }}
          aria-label={`View ${item.title || 'portfolio item'} details`}
        >
          <div className={styles.imageWrapper}>
            <Image
              src={item.image}
              alt={item.alt || item.title || 'Portfolio item'}
              className={styles.galleryImage}
              width={400}
              height={300}
              quality={85}
              loading="lazy"
              placeholder="blur"
              blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAACAAMDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAf/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiMxUf/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
              style={{
                width: '100%',
                height: 'auto',
                objectFit: 'cover'
              }}
            />
          </div>
          {item.title && (
            <div className={styles.itemInfo}>
              <h3 className={styles.itemTitle}>{item.title}</h3>
              {item.description && (
                <p className={styles.itemDescription}>{item.description}</p>
              )}
            </div>
          )}
          <button
            className={`${styles.favoriteButton} ${favorites.has(item.id) ? styles.favorited : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(item.id);
            }}
            aria-label={`${favorites.has(item.id) ? 'Remove from' : 'Add to'} favorites`}
            aria-pressed={favorites.has(item.id)}
          >
            <span className={styles.heartIcon}>♥</span>
          </button>
        </div>
      ))}
    </div>
  );
};

export default GalleryGrid;