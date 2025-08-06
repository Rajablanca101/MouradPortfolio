import React, { useState, useEffect, useRef } from "react";
import { useDarkMode } from "../../Hooks/useDarkMode";
import styles from "./BannerVideo.module.css";

declare const window: any;
declare const navigator: any;
declare const alert: any;
declare interface HTMLElement {
  focus: () => void;
  classList: any;
  scrollIntoView: (options?: any) => void;
  matches: (selector: string) => boolean;
}

// Type definitions for transcript
interface TranscriptItem {
  time: string;
  text: string;
  speaker?: string;
}

interface TranscriptSection {
  title?: string;
  subtitle?: string;
  content: TranscriptItem[];
}

interface TranscriptChapter {
  title: string;
  startTime: string;
  content?: TranscriptItem[];
  sections?: TranscriptSection[];
}

interface VideoTranscript {
  title: string;
  videoId: string;
  duration: string;
  language: string;
  chapters: TranscriptChapter[];
  metadata?: {
    author?: string;
    description?: string;
    keywords?: string[];
    producedBy?: string;
    datePublished?: string;
    captionsAvailable?: boolean;
    audioDescription?: boolean;
  };
}

// Inline transcript data
const videoTranscript: VideoTranscript = {
  title: "US Road Signs Guide",
  videoId: "kzL-nXvusYI",
  duration: "8:45",
  language: "en",
  chapters: [
    {
      title: "Introduction",
      startTime: "00:00",
      content: [
        {
          time: "00:00",
          text: "Are you a first-time driver new to the US and you are confused about why two and three digits maybe a little too much? Why so many excepts? Can't tell the difference? Too much to handle? No worries, this video is for you.",
        },
        {
          time: "00:15",
          text: "Road signs in the US. The content of this video: shapes and colors in signs, signs categories, parking signs, and interstate signs.",
        },
      ],
    },
    {
      title: "Chapter 1: Shapes and Colors",
      startTime: "00:30",
      sections: [
        {
          subtitle: "Shapes",
          content: [
            {
              time: "00:30",
              text: "The octagon, the equilateral triangle, the circle, the diamond, the crossbar, the pennant, the pentagon, and finally the rectangle.",
            },
          ],
        },
        {
          subtitle: "Colors",
          content: [
            {
              time: "00:45",
              text: "The regulatory category known as the red signs, the services category known as the blue signs, the recreational category known as the brown signs, the temporary category known as the orange signs, the pedestrian bicycle and school warning category known as the fluorescent signs, the guide category known as the green signs, the warning category known as the yellow signs, and the enforceable laws information category known as the white signs.",
            },
          ],
        },
      ],
    },
    {
      title: "Chapter 2: Signs Categories",
      startTime: "01:15",
      content: [
        {
          time: "01:15",
          speaker: "Narrator",
          text: "Blue signs show services for travelers such as rest areas, tourist sites, hospitals, and hotels, and these are some examples.",
        },
        {
          time: "01:30",
          speaker: "Narrator",
          text: "Brown signs recreation and cultural points of interest. These signs point out historical sites, parks, or recreational areas.",
        },
        {
          time: "01:45",
          speaker: "Narrator",
          text: "Fluorescent signs for pedestrians, bicycles, and school warning signs. These are some illustrations.",
        },
        {
          time: "02:00",
          speaker: "Narrator",
          text: "Green signs for direction. These signs indicate where a place is or how far a place is from where you are.",
        },
        {
          time: "02:15",
          speaker: "Narrator",
          text: "Orange and pink signs for road work, temporary traffic control, and maintenance warnings. The only difference is that the orange signs are for planned events and the pink signs are for unplanned events. These are a few instances.",
        },
        {
          time: "02:30",
          speaker: "Narrator",
          text: "Red signs indicate stop, yield, or do what is shown on the sign.",
        },
        {
          time: "02:45",
          speaker: "Narrator",
          text: "White signs include information regarding enforceable laws and ordinances.",
        },
        {
          time: "03:00",
          speaker: "Narrator",
          text: "Yellow signs indicate a potential hazard, obstacle, or condition requiring special attention.",
        },
      ],
    },
    {
      title: "Chapter 3: Parking Signs",
      startTime: "03:15",
      sections: [
        {
          subtitle: "Parking Sign Structure",
          content: [
            {
              time: "03:15",
              text: "Let's look at an example of parking signs. The top block tells us that we can park here for a maximum of 2 hours. The middle block is our schedule - you can only park here from Monday to Saturday between 8:00 a.m. and 9:00 p.m. This bottom part or the exception tells you that if you have a C permit, you can always park here.",
            },
          ],
        },
        {
          subtitle: "Four Keys on How to Decode a Parking Sign",
          content: [
            {
              time: "03:45",
              text: "The first key: Top to Bottom. Remember parking signs are meant to be read from top to bottom.",
            },
            {
              time: "04:00",
              text: "The second key: Arrows. Is the green arrow pointing toward your car? If yes, then you may park there within times shown on green. Is the red arrow pointing toward your car? If yes, do not park there on times shown on red.",
            },
            {
              time: "04:30",
              text: "Third key: Date and Time. Is the red arrow pointing toward your car? Do not park there within the time shown in red. Is the green arrow pointing toward your car? You may park there within the time and exceptions or limits are shown in green.",
            },
            {
              time: "05:00",
              text: "The fourth key: The word except. The word except overrides what's above it. If you find a second except, it overrides everything above it including the first except.",
            },
          ],
        },
        {
          subtitle: "No Parking, No Standing, and No Stopping",
          content: [
            {
              time: "05:30",
              text: "No parking: No parking signs ironically mean you can stop the car and you can load or unload people and goods, but you can't leave the car alone.",
            },
            {
              time: "05:45",
              text: "No standing: You can drop people off or pick them up, but you still can't load or unload things from cars or trucks.",
            },
            {
              time: "06:00",
              text: "No stopping: No dropping people off or picking them up and no loading or unloading trucks. You're not supposed to be here unless you're moving.",
            },
          ],
        },
        {
          subtitle: "The Don'ts of Parking",
          content: [
            {
              time: "06:15",
              text: "In a space reserved for people with disabilities, within 15 feet of either side of a fire hydrant, in the same opposite direction of traffic, within five feet of either side of a driveway, within 20 feet of any intersection, more than 12 inches from the curb, in a loading zone designated for trucks, in a loading zone for more than 20 minutes if you are actively loading or unloading your vehicle.",
            },
            {
              time: "06:45",
              text: "Also remember, a parking sign regulation ends when the next sign states otherwise or when the following block begins.",
            },
          ],
        },
      ],
    },
    {
      title: "Chapter 4: Interstate Signs",
      startTime: "07:00",
      sections: [
        {
          subtitle: "Understanding the Numbers on Interstate Highway Signs",
          content: [
            {
              time: "07:00",
              text: "Interstate highways with odd numbers run vertically and their numbers start from the west.",
            },
            {
              time: "07:15",
              text: "Interstate highways with even numbers run horizontally and their numbers start from the south.",
            },
            {
              time: "07:30",
              text: "To avoid confusion, I-50 and I-60 were eliminated because they would likely pass through states that currently have US highways with the same numbers.",
            },
          ],
        },
        {
          subtitle: "Connection Between Interstate Highway Signs",
          content: [
            {
              time: "07:45",
              text: "Is there a connection between these interstate highway signs? Yes, there is a strong connection.",
            },
            {
              time: "08:00",
              text: "If it's three digits, then it's a child interstate highway and the last two digits of it is the parent highway. The latter two digits on any interstate highway reflect the parent highway. In this example, I-210 connects two points of I-10.",
            },
            {
              time: "08:15",
              text: "If the first digit is odd, the highway is going directly to a city. If the first digit is even, the highway is looping around a city.",
            },
            {
              time: "08:30",
              text: "In this example, the main highway is the I-10. The I-510 and I-910 whose first digits are odd connect two points of the I-10 while making their way through City A and City C. The I-210 whose first digit is even is looping around City B.",
            },
          ],
        },
      ],
    },
  ],
  metadata: {
    description:
      "A comprehensive guide to understanding road signs in the United States, covering shapes, colors, categories, parking signs, and interstate highway numbering systems.",
    keywords: [
      "road signs",
      "US driving",
      "parking signs",
      "interstate highways",
      "traffic signs",
      "driving guide",
    ],
    producedBy: "Educational Driving Channel",
    datePublished: "2024",
    captionsAvailable: true,
    audioDescription: false,
  },
};

// Helper function to get full transcript as plain text
const getPlainTextTranscript = () => {
  let plainText = `Video Transcript: ${videoTranscript.title}\n\n`;

  videoTranscript.chapters.forEach((chapter) => {
    plainText += `\n${chapter.title}\n`;
    plainText += "-".repeat(chapter.title.length) + "\n\n";

    if (chapter.content) {
      chapter.content.forEach((item) => {
        plainText += `[${item.time}] ${
          item.speaker ? item.speaker + ": " : ""
        }${item.text}\n\n`;
      });
    }

    if (chapter.sections) {
      chapter.sections.forEach((section) => {
        plainText += `${section.subtitle}\n\n`;
        section.content.forEach((item) => {
          plainText += `[${item.time}] ${
            item.speaker ? item.speaker + ": " : ""
          }${item.text}\n\n`;
        });
      });
    }
  });

  return plainText;
};

const BannerVideo = () => {
  const isDarkMode = useDarkMode();
  const [captionsAvailable, setCaptionsAvailable] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);

  // Added refs for focus management - matching Testimonials pattern
  const containerRef = useRef(null);
  const skipToDataSourcesRef = useRef(null);
  const isInitialLoad = useRef(true);

  // Extract video ID from transcript data
  const videoId = videoTranscript.videoId;

  // Check if captions are available for the video
  useEffect(() => {
    // In production, this would check YouTube API
    // For now, we use the metadata from transcript
    setCaptionsAvailable(videoTranscript.metadata?.captionsAvailable === true);
  }, []);

  // ENHANCED FOCUS MANAGEMENT - Inspired by Testimonials component
  useEffect(() => {
    // Function to handle focus when arriving at video section
    const handleFocus = () => {
      // Small delay to ensure DOM is ready
      setTimeout(() => {
        // Focus the container to show the glow effect
        if (containerRef.current) {
          (containerRef.current as HTMLElement).focus();
          // Add a class to maintain the glow effect
          (containerRef.current as any).classList.add(styles.maintainGlow);
        }
        // Then focus the skip link after a longer delay
        setTimeout(() => {
          if (skipToDataSourcesRef.current) {
            (skipToDataSourcesRef.current as HTMLElement).focus();
          }
          // Remove the glow class after an even longer delay
          setTimeout(() => {
            if (containerRef.current) {
              (containerRef.current as any).classList.remove(
                styles.maintainGlow
              );
            }
          }, 2000); // Keep glow for 2 more seconds after skip link is focused
        }, 1500); // Wait 1.5 seconds before moving focus to skip link
      }, 100);
    };

    // Listen for focus on the video heading
    const videoHeading = document.getElementById("video-heading");
    if (videoHeading) {
      videoHeading.addEventListener("focus", handleFocus);

      // Only check if we arrived here via navigation (not initial load)
      // Check if the focus came from user interaction (not automatic)
      if (document.activeElement === videoHeading && !isInitialLoad.current) {
        handleFocus();
      }
    }

    // Listen for navigation to this section (e.g., from skip links or anchors)
    const handleHashChange = () => {
      if (
        (window as any).location.hash === "#video-heading" ||
        (window as any).location.hash === "#banner-video"
      ) {
        handleFocus();
      }
    };

    (window as any).addEventListener("hashchange", handleHashChange);

    // Check if we arrived here via a hash on load
    if (
      ((window as any).location.hash === "#video-heading" ||
        (window as any).location.hash === "#banner-video") &&
      !isInitialLoad.current
    ) {
      handleFocus();
    }

    // Mark that initial load is complete after a short delay
    setTimeout(() => {
      isInitialLoad.current = false;
    }, 500);

    return () => {
      if (videoHeading) {
        videoHeading.removeEventListener("focus", handleFocus);
      }
      (window as any).removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  // Handle keyboard navigation
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case "Tab":
        // Allow natural tab navigation
        break;
      case "Enter":
      case " ":
        // If focused on container, move to skip link
        if (document.activeElement === containerRef.current) {
          event.preventDefault();
          if (skipToDataSourcesRef.current) {
            (skipToDataSourcesRef.current as HTMLElement).focus();
          }
        }
        break;
    }
  };

  // Render transcript content with proper formatting
  const renderTranscriptContent = () => {
    return videoTranscript.chapters.map((chapter, chapterIndex) => (
      <div key={chapterIndex} className={styles.transcriptChapter}>
        <h3>{chapter.title}</h3>

        {chapter.content &&
          chapter.content.map((item, itemIndex) => (
            <p key={itemIndex}>
              <strong>[{item.time}]</strong> {item.text}
            </p>
          ))}

        {chapter.sections &&
          chapter.sections.map((section, sectionIndex) => (
            <div key={sectionIndex} className={styles.transcriptSection}>
              <h4>{section.subtitle}</h4>
              {section.content.map((item, itemIndex) => (
                <p key={itemIndex}>
                  <strong>[{item.time}]</strong> {item.text}
                </p>
              ))}
            </div>
          ))}
      </div>
    ));
  };

  // Handle skip to data sources - matching Testimonials style
  const handleSkipToDataSources = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    // Hide the skip link by blurring it
    (e.target as any)?.blur();

    const dataSourcesSection = document.getElementById("data-sources-section");
    if (dataSourcesSection) {
      // Add a marker to indicate we're navigating internally
      dataSourcesSection.setAttribute("data-navigated-to", "true");

      dataSourcesSection.scrollIntoView({ behavior: "smooth", block: "start" });

      // After scrolling, focus on the data sources section to trigger glow
      setTimeout(() => {
        // Focus the section heading first to show glow
        const dataSourcesHeading = document.getElementById("sources-heading");
        if (dataSourcesHeading) {
          dataSourcesHeading.focus();
        }

        // Then focus the skip link after a delay
        setTimeout(() => {
          const dataSourcesSkipLink = document.getElementById(
            "data-sources-skip-link"
          );
          if (dataSourcesSkipLink) {
            dataSourcesSkipLink.focus();
          }
        }, 1500); // Delay to show glow effect
      }, 500); // Delay to allow smooth scroll to complete
    }
  };

  return (
    <section
      className={`${styles.BannerVideo} ${isDarkMode ? styles.darkMode : ""}`}
      aria-labelledby="video-heading"
      data-theme={isDarkMode ? "dark" : "light"}
    >
      {/* Skip to data sources link - only visible on focus */}
      <a
        ref={skipToDataSourcesRef}
        href="#data-sources-section"
        className={styles.skipContent}
        onClick={handleSkipToDataSources}
        id="video-skip-link"
        onFocus={(e) => {
          // Check if focus came from keyboard navigation (not initial load)
          if (
            e.target &&
            (e.target as unknown as HTMLElement).matches &&
            (e.target as unknown as HTMLElement).matches(":focus-visible")
          ) {
            // Trigger the glow effect on the container when skip link receives focus
            if (
              containerRef.current &&
              !(containerRef.current as any).classList.contains(
                styles.maintainGlow
              )
            ) {
              (containerRef.current as any).classList.add(styles.maintainGlow);
              // Remove glow after a delay
              setTimeout(() => {
                if (containerRef.current) {
                  (containerRef.current as any).classList.remove(
                    styles.maintainGlow
                  );
                }
              }, 3500);
            }
          }
        }}
      >
        Skip to data sources
      </a>

      {/* Hidden heading for semantic structure and focus management */}
      <h2 id="video-heading" className={styles.visuallyHidden} tabIndex={-1}>
        Educational Video Content
      </h2>

      <div
        ref={containerRef}
        className={styles.videoContainer}
        role="region"
        aria-label="Video player and transcript"
        onKeyDown={handleKeyDown}
        tabIndex={-1}
      >
        {/* Caption availability notice */}
        {!captionsAvailable && (
          <div className={styles.captionNotice} role="alert" aria-live="polite">
            <p className={styles.captionWarning}>
              <strong>Note:</strong> This video may not have accurate captions
              available. Please check the video settings for caption options or
              view the transcript below.
            </p>
          </div>
        )}

        <iframe
          // Force caption display and hide YouTube UI elements
          src={`https://www.youtube.com/embed/${videoId}?cc_load_policy=1&hl=en&cc_lang_pref=en&modestbranding=1&rel=0&showinfo=0&controls=1&disablekb=0&fs=0&iv_load_policy=3&autohide=1&wmode=transparent`}
          title={`${videoTranscript.title} - Educational video with captions`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen={false}
          className={styles.videoIframe}
          aria-label="YouTube video player - Captions available through video controls"
          // Add error handling
          onError={() => setVideoError(true)}
          loading="lazy"
          referrerPolicy="no-referrer"
        />

        {/* Fallback content for iframe failures */}
        {videoError && (
          <div className={styles.errorFallback} role="alert">
            <p>Unable to load video. Alternative options:</p>
            <ul>
              <li>
                <a
                  href={`https://www.youtube.com/watch?v=${videoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Watch video on YouTube with captions, opens in new tab"
                >
                  Watch on YouTube with captions
                </a>
              </li>
              <li>
                <button
                  onClick={() => setShowTranscript(true)}
                  aria-label="View video transcript below"
                  className={styles.transcriptButton}
                >
                  View transcript below
                </button>
              </li>
            </ul>
          </div>
        )}

        {/* Video Text Container - holds both accessibility info and transcript toggle */}
        <div className={styles.VideoTextContainer}>
          <div className={styles.accessibilityInfo}>
            <details>
              <summary>Video Accessibility Information</summary>
              <ul>
                <li>This video includes synchronized captions</li>
                <li>
                  To enable captions, click the CC button in the video player
                </li>
                <li>
                  For keyboard navigation: Tab to focus, Space to play/pause
                </li>
                <li>Full transcript available below</li>
                <li>Video duration: {videoTranscript.duration}</li>
              </ul>
            </details>
          </div>

          <button
            onClick={() => setShowTranscript(!showTranscript)}
            className={styles.transcriptToggle}
            aria-expanded={showTranscript}
            aria-controls="transcript-content"
          >
            {showTranscript ? "Hide" : "Show"} Transcript
          </button>
        </div>

        {/* Video transcript section */}
        <div id="transcript" className={styles.transcriptContainer}>
          {showTranscript && (
            <div id="transcript-content" className={styles.transcriptContent}>
              <div className={styles.transcriptMetadata}>
                <p>
                  <strong>Duration:</strong> {videoTranscript.duration}
                </p>
                <p>
                  <strong>Description:</strong>{" "}
                  {videoTranscript.metadata?.description}
                </p>
              </div>

              {renderTranscriptContent()}

              <div className={styles.transcriptActions}>
                <button
                  onClick={() => {
                    const text = getPlainTextTranscript();
                    navigator.clipboard.writeText(text);
                    alert("Transcript copied to clipboard!");
                  }}
                  className={styles.copyButton}
                  aria-label="Copy transcript to clipboard"
                >
                  Copy Transcript
                </button>
                <button
                  onClick={() => {
                    setShowTranscript(false);
                    // Scroll to video after a brief delay to allow the transcript to start collapsing
                    setTimeout(() => {
                      if (containerRef.current) {
                        (containerRef.current as HTMLElement).scrollIntoView({
                          behavior: "smooth",
                          block: "center",
                        });
                      }
                    }, 100);
                  }}
                  className={styles.hideButton}
                  aria-label="Hide transcript"
                >
                  Hide Transcript
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Anchor point for skip link */}
      <div id="after-video"></div>
    </section>
  );
};

export default BannerVideo;
