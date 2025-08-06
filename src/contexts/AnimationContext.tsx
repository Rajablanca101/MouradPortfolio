"use client";
// contexts/AnimationContext.js
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

interface AnimationContextType {
  isPaused: boolean;
  toggle: () => void;
  pause: () => void;
  resume: () => void;
}

const AnimationContext = createContext<AnimationContextType | undefined>(
  undefined
);

export const useAnimation = () => {
  const context = useContext(AnimationContext);
  if (!context) {
    // During SSR/SSG, provide default values instead of throwing
    if (typeof window === 'undefined') {
      return {
        isPaused: false,
        toggle: () => {},
        pause: () => {},
        resume: () => {},
      };
    }
    throw new Error("useAnimation must be used within AnimationProvider");
  }
  return context;
};

export const AnimationProvider = ({ children }: { children: ReactNode }) => {
  const [isPaused, setIsPaused] = useState(false);

  // Control CSS animations and transitions
  useEffect(() => {
    const style = document.createElement("style");
    style.setAttribute("id", "animation-control-styles");

    if (isPaused) {
      style.textContent = `
        *, *::before, *::after {
          animation-play-state: paused !important;
          animation-duration: 0s !important;
          transition-duration: 0s !important;
          transition-delay: 0s !important;
        }
        
        /* Allow specific hover effects to still work */
        *:hover {
          transition: color 0.3s ease !important,
                     filter 0.3s ease !important,
                     letter-spacing 0.3s ease !important;
        }
        
        /* Ensure accessibility toggle animations still work */
        [data-animation-toggle] {
          transition: all 0.3s ease !important;
          animation: none !important;
        }
      `;
    } else {
      style.textContent = `
        *, *::before, *::after {
          animation-play-state: running !important;
        }
      `;
    }

    // Remove existing style if it exists
    const existingStyle = document.getElementById("animation-control-styles");
    if (existingStyle) {
      existingStyle.remove();
    }

    // Type assertion to fix TypeScript DOM typing issues
    (document as any).head.appendChild(style);

    return () => {
      const styleToRemove = document.getElementById("animation-control-styles");
      if (styleToRemove) {
        styleToRemove.remove();
      }
    };
  }, [isPaused]);

  // Add a class to body to help with CSS targeting
  useEffect(() => {
    if (isPaused) {
      document.body.classList.add("animations-paused");
      document.documentElement.classList.add("animations-paused");
    } else {
      document.body.classList.remove("animations-paused");
      document.documentElement.classList.remove("animations-paused");
    }

    return () => {
      document.body.classList.remove("animations-paused");
      document.documentElement.classList.remove("animations-paused");
    };
  }, [isPaused]);

  const value = {
    isPaused,
    toggle: () => setIsPaused(!isPaused),
    pause: () => setIsPaused(true),
    resume: () => setIsPaused(false),
  };

  return (
    <AnimationContext.Provider value={value}>
      {children}
    </AnimationContext.Provider>
  );
};

// Custom hooks for controlled animations - these must be used in components, not inside the provider
export const useAnimationFrame = (callback: () => void, deps: React.DependencyList = []) => {
  const { isPaused } = useAnimation();
  const callbackRef = React.useRef(callback);

  // Update the ref when callback changes
  React.useEffect(() => {
    callbackRef.current = callback;
  });

  React.useEffect(() => {
    if (isPaused) return;

    let animationId: number;
    const animate = () => {
      callbackRef.current();
      animationId = requestAnimationFrame(animate);
    };
    animationId = requestAnimationFrame(animate);

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPaused, ...deps]);
};

export const useControlledInterval = (callback: () => void, delay: number | null) => {
  const { isPaused } = useAnimation();
  const savedCallback = React.useRef(callback);

  // Update the saved callback when it changes
  React.useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  React.useEffect(() => {
    if (isPaused || !delay) return;

    const tick = () => {
      savedCallback.current();
    };

    const interval = setInterval(tick, delay);
    return () => clearInterval(interval);
  }, [delay, isPaused]);
};

export const useControlledTimeout = (callback: () => void, delay: number | null) => {
  const { isPaused } = useAnimation();
  const savedCallback = React.useRef(callback);

  // Update the saved callback when it changes
  React.useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  React.useEffect(() => {
    if (isPaused || !delay) return;

    const tick = () => {
      savedCallback.current();
    };

    const timeout = setTimeout(tick, delay);
    return () => clearTimeout(timeout);
  }, [delay, isPaused]);
};