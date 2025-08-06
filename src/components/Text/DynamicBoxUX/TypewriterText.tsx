import { useState, useEffect } from "react";
import { useAnimation } from "../../../contexts/AnimationContext";

interface TypewriterTextProps {
  text: string;
  typewriterClass?: string;
  cursorClass?: string;
}

export default function TypewriterText({ text, typewriterClass, cursorClass }: TypewriterTextProps) {
  const { isPaused } = useAnimation();
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    // If animations are paused, show the full text immediately
    if (isPaused) {
      setDisplayText(text);
      return;
    }

    let currentIndex = 0;
    let isDeleting = false;

    const typeInterval = setInterval(
      () => {
        if (!isDeleting) {
          if (currentIndex < text.length) {
            setDisplayText(text.slice(0, currentIndex + 1));
            currentIndex++;
          } else {
            setTimeout(() => {
              isDeleting = true;
            }, 2000);
          }
        } else {
          if (currentIndex > 0) {
            setDisplayText(text.slice(0, currentIndex - 1));
            currentIndex--;
          } else {
            isDeleting = false;
          }
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearInterval(typeInterval);
  }, [text, isPaused]);

  return (
    <span className={typewriterClass}>
      {displayText}
      {/* Hide cursor when animations are paused */}
      {!isPaused && <span className={cursorClass}>|</span>}
    </span>
  );
}
