import React from "react";
import Image from "next/image";
import { Heart } from "lucide-react";
import styles from "./DesignSwippingCards.module.css";

interface Design {
  id: string;
  name: string;
  client: string;
  image: string;
  category?: string;
  description?: string;
}

interface DesignCardProps {
  design: Design;
  onFavorite: (id: string) => void;
  isFavorited: boolean;
  onImageClick: (image: string) => void;
  favoriteCount: number;
  isDarkMode?: boolean;
  favoritesCountStyle?: React.CSSProperties;
  favoritesIconStyle?: React.CSSProperties;
}

const DesignCard = ({
  design,
  onFavorite,
  isFavorited,
  onImageClick,
  favoriteCount,
  favoritesCountStyle,
  favoritesIconStyle,
}: DesignCardProps) => {
  // Keyboard handler for image click
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onImageClick(design.image);
    }
  };

  return (
    <div className={styles.designCard} role="listitem">
      {/* Image Container */}
      <div
        className={styles.imageContainer}
        onClick={() => onImageClick(design.image)}
        role="button"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-label={`View enlarged image of ${design.name}`}
      >
        <Image 
          src={design.image} 
          alt={`${design.name} design`}
          className={styles.designImage}
          quality={85}
          loading="lazy"
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAACAAMDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAf/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiMxUf/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
          fill
        />
      </div>

      {/* Card Content */}
      <div className={styles.cardContent}>
        <h2 className={styles.designName}>{design.name}</h2>
        <p className={styles.designClient}>{design.client}</p>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onFavorite(design.id);
          }}
          className={styles.favoritesButton}
          aria-label={`${isFavorited ? "Remove" : "Add"} ${design.name} ${
            isFavorited ? "from" : "to"
          } favorites. Currently ${favoriteCount} favorites`}
          aria-pressed={isFavorited}
        >
          <Heart
            size={16}
            className={`${styles.favoritesIcon} ${
              isFavorited ? styles.favorited : styles.unfavorited
            }`}
            style={favoritesIconStyle}
            aria-hidden="true"
            onClick={(e) => {
              e.stopPropagation();
              onFavorite(design.id);
            }}
          />
          <span 
            className={styles.favoritesCount}
            style={favoritesCountStyle}
            onClick={(e) => {
              e.stopPropagation();
              onFavorite(design.id);
            }}
          >
            {favoriteCount} favorites
          </span>
        </button>
      </div>
    </div>
  );
};

export default DesignCard;