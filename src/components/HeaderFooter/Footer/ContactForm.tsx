import React, { useState, useEffect, useRef } from "react";
import styles from "./ContactForm.module.css";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // WCAG FIXES: Added state for form validation and error handling
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const formContainerRef = useRef<HTMLDivElement>(null);

  // Focus management for skip link chain - only when explicitly focused from Footer
  useEffect(() => {
    // Only run on client side
    if (typeof window === "undefined") return;

    // Function to handle focus when arriving at contact form
    const handleFocus = () => {
      console.log("Contact form section focused from Footer skip link");

      // Add glow effect to the form container
      if (formContainerRef.current) {
        formContainerRef.current.classList.add(styles.maintainGlow);

        // Remove glow after 2 seconds
        setTimeout(() => {
          if (formContainerRef.current) {
            formContainerRef.current.classList.remove(styles.maintainGlow);
          }
        }, 2000);
      }
    };

    // Function to handle custom skip link navigation event
    const handleSkipLinkNavigation = (event: Event) => {
      console.log(
        "Skip link navigation event received",
        (event as CustomEvent).detail
      );

      // Add glow effect to the form container
      if (formContainerRef.current) {
        formContainerRef.current.classList.add(styles.maintainGlow);

        // Remove glow after 2 seconds
        setTimeout(() => {
          if (formContainerRef.current) {
            formContainerRef.current.classList.remove(styles.maintainGlow);
          }
        }, 2000);
      }
    };

    // Listen for focus on the contact form section
    const contactFormSection = document.getElementById("contact-form-section");
    if (contactFormSection) {
      contactFormSection.addEventListener("focus", handleFocus);
      contactFormSection.addEventListener(
        "skipLinkNavigation",
        handleSkipLinkNavigation
      );
    }

    return () => {
      if (contactFormSection) {
        contactFormSection.removeEventListener("focus", handleFocus);
        contactFormSection.removeEventListener(
          "skipLinkNavigation",
          handleSkipLinkNavigation
        );
      }
    };
  }, []);

  // Also listen for when the contact form is scrolled into view from Footer skip link
  useEffect(() => {
    // Only run on client side
    if (typeof window === "undefined") return;

    const checkForSkipLinkNavigation = () => {
      const contactFormSection = document.getElementById(
        "contact-form-section"
      );
      if (!contactFormSection) return;

      // Create an intersection observer to detect when form comes into view
      const observer = new (window as any).IntersectionObserver(
        (entries: any[]) => {
          entries.forEach((entry: any) => {
            if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
              // Check if we got here from the footer skip link
              const activeElement = document.activeElement;
              if (
                (activeElement &&
                  "id" in activeElement &&
                  activeElement.id === "footer-skip-link") ||
                window.location.hash === "#contact-form-section"
              ) {
                // Add glow effect
                if (formContainerRef.current) {
                  formContainerRef.current.classList.add(styles.maintainGlow);

                  // Remove glow after 2 seconds
                  setTimeout(() => {
                    if (formContainerRef.current) {
                      formContainerRef.current.classList.remove(
                        styles.maintainGlow
                      );
                    }
                  }, 2000);
                }
              }
            }
          });
        },
        { threshold: 0.5 }
      );

      observer.observe(contactFormSection as Element);

      return () => {
        (observer as any).disconnect();
      };
    };

    const cleanup = checkForSkipLinkNavigation();
    return cleanup;
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const target = e.target as any;
    const { name, value } = target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // WCAG FIXES: Clear error when user starts typing - CRITICAL WCAG FIX
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    // WCAG FIXES: Basic validation with accessible error messages - CRITICAL WCAG FIX
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setErrors({});
      } else {
        setSubmitStatus("error");
        console.error("Server error:", (data as any).error);
      }
    } catch (error) {
      setSubmitStatus("error");
      console.error("Network error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Function to handle skip to top - updated to match Header style
  const handleSkipToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    // Hide the skip link by blurring it
    e.currentTarget.blur();

    // Only run on client side
    if (typeof window !== "undefined") {
      (window as any).scrollTo({ top: 0, behavior: "smooth" });

      // Focus on the first focusable element or body
      const firstFocusable = document.querySelector(
        'a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
      ) as HTMLElement | null;
      if (firstFocusable) {
        firstFocusable.focus();
      } else {
        document.body.focus();
      }
    }
  };

  return (
    <div
      ref={formContainerRef}
      className={styles.footerContactForm}
      id="contact-form-section"
      tabIndex={-1}
    >
      {/* Skip to top link - positioned at the beginning for tab order */}
      <a
        href="#top"
        className={styles.skipContent}
        onClick={handleSkipToTop}
        id="skip-to-top-link"
      >
        Skip to top
      </a>

      {/* WCAG FIXES: Changed to h2 and added proper id for aria-labelledby - CRITICAL WCAG FIX */}
      <h2 id="contact-form-title" className={styles.formTitle}>
        Get in Touch
      </h2>

      {/* WCAG FIXES: Added role and aria-labelledby for form landmark - CRITICAL WCAG FIX */}
      <form
        className={styles.contactForm}
        onSubmit={handleSubmit}
        role="form"
        aria-labelledby="contact-form-title"
        noValidate
      >
        <div className={styles.formGroup}>
          {/* WCAG FIXES: Added proper label and aria-describedby for error - CRITICAL WCAG FIX */}
          <label htmlFor="contact-name" className={styles.visuallyHidden}>
            Your name
          </label>
          <input
            type="text"
            id="contact-name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
            placeholder="Your name"
            aria-describedby={errors.name ? "name-error" : undefined}
            aria-invalid={errors.name ? "true" : "false"}
          />
          {/* WCAG FIXES: Added accessible error message - CRITICAL WCAG FIX */}
          {errors.name && (
            <span id="name-error" className={styles.errorMessage} role="alert">
              {errors.name}
            </span>
          )}
        </div>

        <div className={styles.formGroup}>
          {/* WCAG FIXES: Added proper label and aria-describedby for error - CRITICAL WCAG FIX */}
          <label
            htmlFor="contact-email"
            id="after-footer"
            className={styles.visuallyHidden}
          >
            Your email
          </label>
          <input
            type="email"
            id="contact-email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
            placeholder="Your email"
            aria-describedby={errors.email ? "email-error" : undefined}
            aria-invalid={errors.email ? "true" : "false"}
          />
          {/* WCAG FIXES: Added accessible error message - CRITICAL WCAG FIX */}
          {errors.email && (
            <span id="email-error" className={styles.errorMessage} role="alert">
              {errors.email}
            </span>
          )}
        </div>

        <div className={styles.formGroup}>
          {/* WCAG FIXES: Added proper label and aria-describedby for error - CRITICAL WCAG FIX */}
          <label htmlFor="contact-message" className={styles.visuallyHidden}>
            Your message
          </label>
          <textarea
            id="contact-message"
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            required
            rows={3}
            placeholder="Your message..."
            aria-describedby={errors.message ? "message-error" : undefined}
            aria-invalid={errors.message ? "true" : "false"}
          />
          {/* WCAG FIXES: Added accessible error message - CRITICAL WCAG FIX */}
          {errors.message && (
            <span
              id="message-error"
              className={styles.errorMessage}
              role="alert"
            >
              {errors.message}
            </span>
          )}
        </div>

        {/* WCAG FIXES: Added aria-describedby for button state - CRITICAL WCAG FIX */}
        <button
          type="submit"
          className={styles.submitBtn}
          disabled={isSubmitting}
          aria-describedby="submit-status"
        >
          {isSubmitting ? "Sending..." : "Send Message"}
        </button>

        {/* WCAG FIXES: Added visually hidden status for screen readers - CRITICAL WCAG FIX */}
        <span id="submit-status" className={styles.visuallyHidden}>
          {isSubmitting ? "Form is being submitted" : "Form ready to submit"}
        </span>
      </form>

      {/* Success/Error Messages */}
      {submitStatus === "success" && (
        <div className={styles.successMessage} role="alert">
          Message sent successfully! We&apos;ll get back to you soon.
        </div>
      )}

      {submitStatus === "error" && (
        <div className={styles.errorMessage} role="alert">
          Failed to send message. Please try again or contact us directly.
        </div>
      )}
    </div>
  );
};

export default ContactForm;
