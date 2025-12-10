import { useEffect, useCallback, useRef } from "react";
import { queryClient } from "@/lib/queryClient";

const PREFETCH_ROUTES = [
  { path: "/", queryKey: ["/api/posts/featured"] },
  { path: "/blog/tech", queryKey: ["/api/posts/category", "Tech Blog"] },
  { path: "/blog/personal", queryKey: ["/api/posts/category", "Personal Blog"] },
  { path: "/projects", queryKey: ["/api/projects"] },
  { path: "/about", queryKey: ["/api/about"] },
];

export function RoutePrefetcher() {
  const prefetchedPaths = useRef<Set<string>>(new Set());

  const prefetchRoute = useCallback((path: string) => {
    if (prefetchedPaths.current.has(path)) return;
    
    const route = PREFETCH_ROUTES.find(r => r.path === path);
    if (route) {
      prefetchedPaths.current.add(path);
      queryClient.prefetchQuery({
        queryKey: route.queryKey,
        staleTime: 30000, // 30 seconds
      });
    }
  }, []);

  useEffect(() => {
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest("a");
      if (link) {
        const href = link.getAttribute("href");
        if (href && href.startsWith("/")) {
          prefetchRoute(href);
        }
      }
    };

    // Also prefetch on idle
    const idleCallback = () => {
      PREFETCH_ROUTES.forEach(route => prefetchRoute(route.path));
    };

    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    
    if ("requestIdleCallback" in window) {
      (window as any).requestIdleCallback(idleCallback, { timeout: 5000 });
    } else {
      setTimeout(idleCallback, 3000);
    }

    return () => {
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, [prefetchRoute]);

  return null;
}
