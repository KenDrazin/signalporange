import { Link, useLocation } from "wouter";
import { Moon, Sun, Menu, ChevronDown, ChevronRight } from "lucide-react";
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
  const [mobileBlogOpen, setMobileBlogOpen] = useState(false);

  const { data: pageSettings } = useQuery<PageSetting[]>({
    queryKey: ["/api/page-settings"],
  });

  const getPageSetting = (pageKey: string) =>
    pageSettings?.find((s) => s.pageKey === pageKey);

  const isPageEnabled = (pageKey: string) =>
    getPageSetting(pageKey)?.isEnabled !== false;

  const isBlogActive =
    location.startsWith("/blog/tech") || location.startsWith("/blog/personal");

  const isActive = (href: string) => location === href;

  const navLinkClass = (active: boolean) =>
    `px-3 py-2 rounded-md text-sm font-medium hover-elevate active-elevate-2 flex items-center gap-1.5 whitespace-nowrap ${
      active ? "text-primary" : "text-muted-foreground"
    }`;

  return (
    <header className="sticky top-0 z-50 glass-panel">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">

          {/* Logo */}
          <Link
            href="/"
            data-testid="link-home"
            className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-md px-3 py-2 -ml-3 shrink-0"
          >
            <span className="font-headline text-xl font-bold tracking-tight">
              <span className="text-primary">Signal</span> Orange
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-0.5">

            {/* About */}
            <Link
              href="/about"
              data-testid="link-nav-about"
              className={navLinkClass(isActive("/about"))}
            >
              About
              {!isPageEnabled("about") && (
                <Badge variant="secondary" className="text-xs px-1.5 py-0.5">
                  Coming Soon
                </Badge>
              )}
            </Link>

            {/* Blog — hover dropdown */}
            <div className="relative group">
              <div
                className={`${navLinkClass(isBlogActive)} cursor-default select-none`}
                data-testid="link-nav-blog"
              >
                Blog
                <ChevronDown className="h-3 w-3 transition-transform duration-200 group-hover:rotate-180" />
              </div>

              {/* Dropdown panel — always rendered, toggled with visibility */}
              <div className="absolute top-full left-0 mt-1 w-48 rounded-md border bg-popover shadow-md invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-opacity duration-150 p-1 z-50">
                <Link
                  href="/blog/tech"
                  data-testid="link-nav-tech-blog"
                  className={`flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium hover-elevate active-elevate-2 ${
                    isActive("/blog/tech") ? "text-primary" : "text-muted-foreground"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Tech Blog
                  {!isPageEnabled("tech-blog") && (
                    <Badge variant="secondary" className="text-xs px-1.5 py-0.5">
                      Soon
                    </Badge>
                  )}
                </Link>
                <Link
                  href="/blog/personal"
                  data-testid="link-nav-personal-blog"
                  className={`flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium hover-elevate active-elevate-2 ${
                    isActive("/blog/personal") ? "text-primary" : "text-muted-foreground"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Personal Blog
                  {!isPageEnabled("personal-blog") && (
                    <Badge variant="secondary" className="text-xs px-1.5 py-0.5">
                      Soon
                    </Badge>
                  )}
                </Link>
              </div>
            </div>

            {/* Projects */}
            <Link
              href="/projects"
              data-testid="link-nav-projects"
              className={navLinkClass(isActive("/projects"))}
            >
              Projects
              {!isPageEnabled("projects") && (
                <Badge variant="secondary" className="text-xs px-1.5 py-0.5">
                  Coming Soon
                </Badge>
              )}
            </Link>

            {/* Contact */}
            <Link
              href="/contact"
              data-testid="link-nav-contact"
              className={navLinkClass(isActive("/contact"))}
            >
              Contact
              {!isPageEnabled("contact") && (
                <Badge variant="secondary" className="text-xs px-1.5 py-0.5">
                  Coming Soon
                </Badge>
              )}
            </Link>

            {/* Divider */}
            <div className="h-4 w-px bg-border mx-1" aria-hidden />

            {/* The Richest Room */}
            <Link
              href="/cx-book"
              data-testid="link-nav-the-richest-room"
              className={navLinkClass(isActive("/cx-book"))}
            >
              The Richest Room
              <Badge variant="secondary" className="text-xs px-1.5 py-0.5">
                New
              </Badge>
            </Link>

            {/* AI Productivity */}
            <Link
              href="/ai-productivity"
              data-testid="link-nav-ai-productivity"
              className={navLinkClass(isActive("/ai-productivity"))}
            >
              AI Productivity
              <Badge variant="secondary" className="text-xs px-1.5 py-0.5">
                $19.99
              </Badge>
            </Link>

            {/* Podcast — only if enabled or showing "Coming Soon" */}
            {isPageEnabled("podcast") ? (
              <Link
                href="/podcast"
                data-testid="link-nav-podcast"
                className={navLinkClass(isActive("/podcast"))}
              >
                Podcast
              </Link>
            ) : (
              <Link
                href="/podcast"
                data-testid="link-nav-podcast"
                className={navLinkClass(isActive("/podcast"))}
              >
                Podcast
                <Badge variant="secondary" className="text-xs px-1.5 py-0.5">
                  Soon
                </Badge>
              </Link>
            )}
          </nav>

          {/* Right-side controls */}
          <div className="flex items-center gap-2 shrink-0">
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

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-3 border-t border-white/10">
            <div className="flex flex-col gap-0.5">
              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                data-testid="link-mobile-about"
                className={`px-4 py-3 rounded-md text-sm font-medium hover-elevate active-elevate-2 flex items-center gap-2 ${
                  isActive("/about") ? "text-primary" : "text-muted-foreground"
                }`}
              >
                About
              </Link>

              {/* Blog group in mobile */}
              <button
                onClick={() => setMobileBlogOpen(!mobileBlogOpen)}
                data-testid="button-mobile-blog"
                className="px-4 py-3 rounded-md text-sm font-medium hover-elevate active-elevate-2 flex items-center justify-between text-muted-foreground w-full text-left"
              >
                Blog
                <ChevronRight
                  className={`h-4 w-4 transition-transform duration-200 ${
                    mobileBlogOpen ? "rotate-90" : ""
                  }`}
                />
              </button>
              {mobileBlogOpen && (
                <div className="ml-4 flex flex-col gap-0.5">
                  <Link
                    href="/blog/tech"
                    onClick={() => setMobileMenuOpen(false)}
                    data-testid="link-mobile-tech-blog"
                    className={`px-4 py-2.5 rounded-md text-sm hover-elevate active-elevate-2 flex items-center gap-2 ${
                      isActive("/blog/tech") ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    Tech Blog
                    {!isPageEnabled("tech-blog") && (
                      <Badge variant="secondary" className="text-xs px-1.5 py-0.5">
                        Soon
                      </Badge>
                    )}
                  </Link>
                  <Link
                    href="/blog/personal"
                    onClick={() => setMobileMenuOpen(false)}
                    data-testid="link-mobile-personal-blog"
                    className={`px-4 py-2.5 rounded-md text-sm hover-elevate active-elevate-2 flex items-center gap-2 ${
                      isActive("/blog/personal") ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    Personal Blog
                    {!isPageEnabled("personal-blog") && (
                      <Badge variant="secondary" className="text-xs px-1.5 py-0.5">
                        Soon
                      </Badge>
                    )}
                  </Link>
                </div>
              )}

              <Link
                href="/projects"
                onClick={() => setMobileMenuOpen(false)}
                data-testid="link-mobile-projects"
                className={`px-4 py-3 rounded-md text-sm font-medium hover-elevate active-elevate-2 flex items-center gap-2 ${
                  isActive("/projects") ? "text-primary" : "text-muted-foreground"
                }`}
              >
                Projects
              </Link>

              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                data-testid="link-mobile-contact"
                className={`px-4 py-3 rounded-md text-sm font-medium hover-elevate active-elevate-2 flex items-center gap-2 ${
                  isActive("/contact") ? "text-primary" : "text-muted-foreground"
                }`}
              >
                Contact
              </Link>

              <div className="h-px bg-border my-1 mx-2" />

              <Link
                href="/cx-book"
                onClick={() => setMobileMenuOpen(false)}
                data-testid="link-mobile-the-richest-room"
                className={`px-4 py-3 rounded-md text-sm font-medium hover-elevate active-elevate-2 flex items-center gap-2 ${
                  isActive("/cx-book") ? "text-primary" : "text-muted-foreground"
                }`}
              >
                The Richest Room
                <Badge variant="secondary" className="text-xs px-1.5 py-0.5">
                  New
                </Badge>
              </Link>

              <Link
                href="/ai-productivity"
                onClick={() => setMobileMenuOpen(false)}
                data-testid="link-mobile-ai-productivity"
                className={`px-4 py-3 rounded-md text-sm font-medium hover-elevate active-elevate-2 flex items-center gap-2 ${
                  isActive("/ai-productivity") ? "text-primary" : "text-muted-foreground"
                }`}
              >
                AI Productivity
                <Badge variant="secondary" className="text-xs px-1.5 py-0.5">
                  $19.99
                </Badge>
              </Link>

              <Link
                href="/podcast"
                onClick={() => setMobileMenuOpen(false)}
                data-testid="link-mobile-podcast"
                className={`px-4 py-3 rounded-md text-sm font-medium hover-elevate active-elevate-2 flex items-center gap-2 ${
                  isActive("/podcast") ? "text-primary" : "text-muted-foreground"
                }`}
              >
                Podcast
                {!isPageEnabled("podcast") && (
                  <Badge variant="secondary" className="text-xs px-1.5 py-0.5">
                    Soon
                  </Badge>
                )}
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
