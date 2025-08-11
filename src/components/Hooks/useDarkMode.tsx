// hooks/useDarkMode.tsx
import { useEffect, useState } from "react";

interface UseDarkModeReturn {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  setDarkMode: (value: boolean) => void;
}

export const useDarkMode = (): boolean => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true); // Default to true to match Header
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // Ensure we're running on the client side
    if (typeof window === 'undefined') return;
    
    setIsClient(true);

    // Function to check current dark mode state
    const checkDarkMode = () => {
      try {
        const storedDarkMode = localStorage.getItem("darkMode");

        // Match the Header logic: default to true if not set
        if (storedDarkMode === null) {
          setIsDarkMode(true);
          return true;
        }

        const isDark = storedDarkMode === "true";
        setIsDarkMode(isDark);
        return isDark;
      } catch (error) {
        // Fallback if localStorage is not available
        setIsDarkMode(true);
        return true;
      }
    };

    // Initial check
    checkDarkMode();

    // Listen for localStorage changes (for syncing between tabs/components)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "darkMode") {
        checkDarkMode();
      }
    };

    // Listen for custom dark mode change events
    const handleDarkModeChange = () => {
      checkDarkMode();
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("darkModeChanged", handleDarkModeChange);

    // Also listen for changes via MutationObserver on body class
    let observer: MutationObserver | null = null;
    
    if (typeof MutationObserver !== 'undefined') {
      observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          if (
            mutation.type === "attributes" &&
            mutation.attributeName === "class"
          ) {
            const hasDarkClass = document.body.classList.contains("dark-mode");
            if (hasDarkClass !== isDarkMode) {
              checkDarkMode();
            }
          }
        });
      });

      observer.observe(document.body, {
        attributes: true,
        attributeFilter: ["class"],
      });
    }

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("darkModeChanged", handleDarkModeChange);
      if (observer) {
        observer.disconnect();
      }
    };
  }, []);

  // Return true during SSR to match Header's default
  if (!isClient) {
    return true;
  }

  return isDarkMode;
};

// Enhanced version with toggle functionality
export const useDarkModeWithToggle = (): UseDarkModeReturn => {
  const [isDarkMode, setIsDarkModeState] = useState<boolean>(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // Ensure we're running on the client side
    if (typeof window === 'undefined') return;
    
    setIsClient(true);

    try {
      // Check if dark mode is enabled in the system or stored in localStorage
      const darkModeMediaQuery = window.matchMedia(
        "(prefers-color-scheme: dark)"
      );
      const storedDarkMode = localStorage.getItem("darkMode");

      // Set initial dark mode state
      if (storedDarkMode !== null) {
        setIsDarkModeState(storedDarkMode === "true");
      } else {
        setIsDarkModeState(darkModeMediaQuery.matches);
      }

      // Listen for system dark mode changes
      const handleChange = (e: MediaQueryListEvent) => {
        try {
          if (localStorage.getItem("darkMode") === null) {
            setIsDarkModeState(e.matches);
          }
        } catch (error) {
          // Fallback if localStorage is not available
          setIsDarkModeState(e.matches);
        }
      };

      darkModeMediaQuery.addEventListener("change", handleChange);

      return () => {
        darkModeMediaQuery.removeEventListener("change", handleChange);
      };
    } catch (error) {
      // Fallback if matchMedia is not available
      setIsDarkModeState(false);
    }
  }, []);

  const setDarkMode = (value: boolean) => {
    setIsDarkModeState(value);
    if (isClient && typeof window !== 'undefined') {
      try {
        localStorage.setItem("darkMode", value.toString());
      } catch (error) {
        // Fallback if localStorage is not available
        console.warn('Failed to save dark mode preference to localStorage');
      }
    }
  };

  const toggleDarkMode = () => {
    setDarkMode(!isDarkMode);
  };

  return {
    isDarkMode: isClient ? isDarkMode : false,
    toggleDarkMode,
    setDarkMode,
  };
};
