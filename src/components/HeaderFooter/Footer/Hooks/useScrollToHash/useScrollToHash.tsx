// hooks/useScrollToHash.js
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

declare var document: Document;
declare var window: Window;

const useScrollToHash = () => {
  const pathname = usePathname();

  useEffect(() => {
    // Check if there's a hash in the URL
    const hash = (window as any).location.hash;
    if (hash) {
      // Use a longer delay to ensure the component and all its children have rendered
      const timer = setTimeout(() => {
        const element = (document as any).getElementById(hash.substring(1));
        if (element) {
          element.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
          });
        }
      }, 500); // Increased delay to ensure page is fully loaded

      return () => clearTimeout(timer);
    }
  }, [pathname]);
};

export default useScrollToHash;