import { useEffect, useRef } from "react";
import { useLocation } from "wouter";

export function PageViewTracker() {
  const [location] = useLocation();
  const lastTrackedPath = useRef<string>("");

  useEffect(() => {
    if (location === lastTrackedPath.current) return;
    lastTrackedPath.current = location;

    const trackView = async () => {
      try {
        const postSlugMatch = location.match(/\/blog\/(?:tech|personal)\/([^/]+)/);
        const postSlug = postSlugMatch ? postSlugMatch[1] : null;

        await fetch("/api/track-view", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            path: location,
            postSlug,
          }),
        });
      } catch {
        // Silently fail - don't break the site for analytics
      }
    };

    // Small delay to avoid tracking during rapid navigation
    const timeout = setTimeout(trackView, 100);
    return () => clearTimeout(timeout);
  }, [location]);

  return null;
}
