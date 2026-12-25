import posthog from "posthog-js";
import { useEffect } from "react";

type EventProperties = Record<string, string>;

export function trackEvent(
  eventName: string,
  properties?: EventProperties
) {
  try {
    posthog.capture(eventName, properties);
  } catch {
    // Analytics must never interrupt a visitor interaction.
  }
}

export function useSectionViewed(sectionName: string) {
  useEffect(() => {
    const section = document.getElementById(sectionName);
    if (!section) return;

    const storageKey = `portfolio:section-viewed:${sectionName}`;
    try {
      if (window.sessionStorage.getItem(storageKey)) return;
    } catch {
      // Continue with in-memory deduplication if storage is unavailable.
    }

    let tracked = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || tracked) return;
        tracked = true;

        try {
          if (window.sessionStorage.getItem(storageKey)) {
            observer.disconnect();
            return;
          }
          window.sessionStorage.setItem(storageKey, "1");
        } catch {
          // The local flag still prevents repeat events during this mount.
        }

        trackEvent("section_viewed", { section_name: sectionName });
        observer.disconnect();
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [sectionName]);
}
