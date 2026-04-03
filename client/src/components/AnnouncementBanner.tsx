import { useState } from "react";
import { X, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export function AnnouncementBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      className="w-full flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundColor: "#1a1a1a",
        minHeight: "44px",
        padding: "10px 1rem",
      }}
    >
      {/* Spacer for centering on desktop */}
      <div className="hidden sm:block w-6 shrink-0" aria-hidden />

      {/* Content — centered */}
      <div className="flex-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
        <span
          className="text-sm font-medium"
          style={{ color: "#e5e5e5" }}
        >
          Free AI Training Resources &mdash; Learn AI fundamentals, NLP, and CX applications. No cost.
        </span>
        <Link
          href="/training/login"
          data-testid="link-announcement-resources"
          className="inline-flex items-center gap-1 text-sm font-semibold whitespace-nowrap transition-opacity hover:opacity-80"
          style={{ color: "#d1d5db" }}
        >
          Access Free Resources
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Dismiss */}
      <button
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        data-testid="button-dismiss-announcement"
        className="shrink-0 rounded p-1 transition-opacity hover:opacity-70"
        style={{ color: "#9ca3af" }}
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
