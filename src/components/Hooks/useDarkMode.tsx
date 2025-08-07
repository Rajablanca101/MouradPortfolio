// hooks/useDarkMode.tsx
import { useEffect, useState } from "react";

declare const localStorage: any;
declare const document: any;
declare const window: any;
declare const MutationObserver: any;
declare type StorageEvent = any;
declare type MediaQueryListEvent = any;

interface UseDarkModeReturn {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  setDarkMode: (value: boolean) => void;
}

export const useDarkMode = (): boolean => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true); // Default to true to match Header
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);

    // Function to check current dark mode state
    const checkDarkMode = () => {
      const storedDarkMode = localStorage.getItem("darkMode");

      // Match the Header logic: default to true if not set
      if (storedDarkMode === null) {
        setIsDarkMode(true);
        return true;
      }

      const isDark = storedDarkMode === "true";
      setIsDarkMode(isDark);
      return isDark;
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

    (window as any).addEventListener("storage", handleStorageChange);
    (window as any).addEventListener("darkModeChanged", handleDarkModeChange);

    // Also listen for changes via MutationObserver on body class
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (
          mutation.type === "attributes" &&
          mutation.attributeName === "class"
        ) {
          const hasDarkClass = (document.body as any).classList.contains("dark-mode");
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

    return () => {
      (window as any).removeEventListener("storage", handleStorageChange);
      (window as any).removeEventListener("darkModeChanged", handleDarkModeChange);
      observer.disconnect();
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
    setIsClient(true);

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
      if (localStorage.getItem("darkMode") === null) {
        setIsDarkModeState(e.matches);
      }
    };

    darkModeMediaQuery.addEventListener("change", handleChange);

    return () => {
      darkModeMediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  const setDarkMode = (value: boolean) => {
    setIsDarkModeState(value);
    if (isClient) {
      localStorage.setItem("darkMode", value.toString());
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
