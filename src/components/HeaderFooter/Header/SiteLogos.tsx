import styles from "./SiteLogos.module.css";

interface SiteLogosProps {
  className?: string;
  isDarkMode?: boolean;
}

export default function SiteLogos({
  className = "",
  isDarkMode = false,
}: SiteLogosProps) {

  // Combine the passed className with dark mode class if needed
  const combinedClassName = `${className} ${isDarkMode ? styles.darkMode : ""}`;

  return (
    <div style={{ position: 'relative' }}>
      <img
        src="/images/logo/mourad-logo.svg"
        alt="Mourad Portfolio Logo"
        className={combinedClassName}
        width={100}
        height={60}
        style={{ pointerEvents: 'none', display: 'block' }}
        onError={(e) => {
          console.warn("SVG image failed to load");
          // Fallback to a simple placeholder or hide
          e.currentTarget.style.display = 'none';
        }}
      />
    </div>
  );
}