import { Link, useLocation } from "wouter";
import { Moon, Sun, Menu } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { PageSetting } from "@shared/schema";

export function SiteHeader() {
  const [location] = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { data: pageSettings } = useQuery<PageSetting[]>({
    queryKey: ["/api/page-settings"],
  });

  // Map page keys to their corresponding routes
  const pageKeyToRoute: Record<string, string> = {
    "about": "/about",
    "tech-blog": "/blog/tech",
    "personal-blog": "/blog/personal",
    "projects": "/projects",
    "contact": "/contact",
    "podcast": "/podcast",
    "ai-guide": "/ai-guide",
    "pricing": "/pricing",
  };

  // Pages that should be completely hidden when disabled (not show "Coming Soon")
  const hideWhenDisabled = ["pricing"];

  // Base navigation items
  const baseNavItems = [
    { label: "About Me", href: "/about", pageKey: "about" },
    { label: "AI Guide", href: "/ai-guide", pageKey: "ai-guide", defaultBadge: "FREE" as const },
    { label: "AI Literacy", href: "/ai-literacy" },
    { label: "AI Productivity", href: "/ai-productivity", defaultBadge: "$19.99" as const },
    { label: "Tech Blog", href: "/blog/tech", pageKey: "tech-blog" },
    { label: "Personal Blog", href: "/blog/personal", pageKey: "personal-blog" },
    { label: "Projects", href: "/projects", pageKey: "projects" },
    { label: "Pricing", href: "/pricing", pageKey: "pricing" },
    { label: "Contact", href: "/contact", pageKey: "contact" },
    { label: "Podcast", href: "/podcast", pageKey: "podcast" },
  ];

  // Filter out hidden pages and add badges to disabled pages
  const navItems = baseNavItems
    .filter(item => {
      if (!item.pageKey) return true;
      // Hide pages that should be invisible when disabled
      if (hideWhenDisabled.includes(item.pageKey)) {
        const setting = pageSettings?.find(s => s.pageKey === item.pageKey);
        return setting?.isEnabled !== false;
      }
      return true;
    })
    .map(item => {
      if (!item.pageKey) return { ...item, badge: undefined };
      
      const setting = pageSettings?.find(s => s.pageKey === item.pageKey);
      if (setting && !setting.isEnabled) {
        return { ...item, badge: "Coming Soon" as const };
      }
      // Show the default badge (like "FREE") if page is enabled and has one
      return { ...item, badge: (item as any).defaultBadge };
    });

  const isActive = (href: string) => location === href;

  return (
    <header className="sticky top-0 z-50 glass-panel">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link 
            href="/" 
            data-testid="link-home"
            className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-md px-3 py-2 -ml-3"
          >
            <span className="font-headline text-xl font-bold tracking-tight">
              <span className="text-primary">Signal</span> Orange
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link 
                key={item.href} 
                href={item.href}
                data-testid={`link-nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors hover-elevate active-elevate-2 flex items-center gap-2 ${
                  isActive(item.href)
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
              >
                {item.label}
                {item.badge && (
                  <Badge variant="secondary" className="text-xs px-1.5 py-0.5">
                    {item.badge}
                  </Badge>
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="ghost"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
              aria-label="Toggle theme"
            >
              {theme === "light" ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5" />
              )}
            </Button>

            <Button
              size="icon"
              variant="ghost"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
              aria-label="Toggle menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-white/10">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link 
                  key={item.href} 
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`link-mobile-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                  className={`px-4 py-3 rounded-md text-sm font-medium transition-colors hover-elevate active-elevate-2 flex items-center gap-2 ${
                    isActive(item.href)
                      ? "text-primary"
                      : "text-muted-foreground"
                  }`}
                >
                  {item.label}
                  {item.badge && (
                    <Badge variant="secondary" className="text-xs px-1.5 py-0.5">
                      {item.badge}
                    </Badge>
                  )}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
