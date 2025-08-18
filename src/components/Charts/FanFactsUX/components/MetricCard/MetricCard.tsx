import React from "react";
import { LucideIcon } from "lucide-react";
import { useDarkMode } from "../../../../Hooks/useDarkMode";
import styles from "./MetricCard.module.css";

interface MetricCardProps {
  title: string;
  icon?: LucideIcon;
  children: React.ReactNode;
  onClick?: (event: React.MouseEvent<HTMLDivElement> | React.KeyboardEvent<HTMLDivElement>) => void;
  className?: string;
  "aria-label"?: string;
  "aria-describedby"?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  icon: Icon,
  children,
  onClick,
  className,
  "aria-label": ariaLabel,
  "aria-describedby": ariaDescribedBy,
  ...props
}) => {
  const isDarkMode = useDarkMode();

  // Generate proper ARIA label for elements
  const getAriaLabel = () => {
    if (ariaLabel) return ariaLabel;
    return `${title} metric card`;
  };

  // Only make the card focusable if it has an onClick handler (is interactive)
  const isInteractive = !!onClick;

  return (
    <div
      className={`${styles.card} ${isDarkMode ? styles.dark : styles.light} ${
        className || ""
      }`}
      onClick={onClick}
      tabIndex={isInteractive ? 0 : undefined}
      onKeyDown={
        isInteractive
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick(e);
              }
            }
          : undefined
      }
      role={isInteractive ? "button" : "group"}
      // Added proper ARIA labeling for screen readers
      aria-label={getAriaLabel()}
      aria-describedby={ariaDescribedBy}
      title={title}
      {...props}
    >
      <div className={styles.header}>
        {Icon && (
          <div
            className={`${styles.icon} ${
              isDarkMode ? styles.iconDark : styles.iconLight
            }`}
          >
            {/* Added aria-hidden to decorative icon */}
            <Icon size={20} aria-hidden="true" />
          </div>
        )}
        {/* Added proper heading hierarchy with id for referencing */}
        <h3
          className={`${styles.title} ${
            isDarkMode ? styles.titleDark : styles.titleLight
          }`}
          id={`${title.replace(/\s+/g, "-").toLowerCase()}-title`}
        >
          {title}
        </h3>
      </div>
      <div className={styles.content}>
        {children}
      </div>
    </div>
  );
};

export default MetricCard;
