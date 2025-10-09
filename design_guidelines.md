# Design Guidelines for Ken Drazin Personal Blog

## Design Approach
**Reference-Based Hybrid**: Combine Wired.com and Gizmodo's bold headline hierarchy and card-driven grids with Apple iOS liquid glass (glassmorphism) aesthetics.

## Brand & Visual Identity

### Color Palette
**Primary Brand Color**: YETI King Crab Orange (#FF6A00 placeholder - adjustable)
- Generate full tonal scale: `--crab-50` through `--crab-900`
- **Theme**: Neutral grayscale foundation + crab-orange accents
- **Contrast**: High contrast, WCAG AA compliant for accessibility

### Glassmorphism (Liquid Glass Style)
Apply to:
- Site header (sticky)
- Category bar (sticky on blog pages)
- Featured callouts and panels

**Glass Panel Specifications**:
- Semi-transparent background: `rgba(var(--surface-rgb), 0.55)`
- Backdrop filter: `blur(16px) saturate(120%)`
- Subtle borders: `rgba(255,255,255,0.2)` in light mode, `rgba(255,255,255,0.08)` in dark mode
- Graceful fallback for browsers without backdrop-filter support

### Typography
- **Body Text**: System UI stack or Inter
- **Headlines**: Strong, condensed font (Inter Tight or similar)
- **Headline Style**: Tight line-height mimicking Wired/Gizmodo
- **Spacing**: Generous white space throughout, except condensed headlines

### Dark Mode
- Auto-detection via `prefers-color-scheme`
- Manual toggle in header
- Persist preference via localStorage
- Smooth transitions, no color flashes when toggling

## Layout System

### Magazine Grid Layout (Home & Blog Indexes)
- **Hero Story**: One large featured story card
- **Secondary Grid**: 2-3 column card grid with varied card sizes
- Create visual hierarchy through size variation

### Navigation Structure
- **Top Nav** (glass, sticky): Logo/wordmark "Ken Drazin", About Me, Tech Blog, Personal Blog, Projects
- **Secondary Category Bar** (sticky on blog pages): Switch between Tech/Personal blogs
- **Footer**: LinkedIn icon, email mailto (ken.drazin@gmail.com), copyright

### Spacing & Rhythm
- Generous white space between sections
- Responsive padding that scales appropriately
- Mobile-first approach (360px minimum width)

## Component Specifications

### Cards & Interactions
- **Generous hover states** on all cards
- **Subtle motion** (reduced-motion-safe)
- Cards show: title, excerpt, publish date, tags, featured image
- Varied card sizes in grid for visual interest

### Page-Specific Components

**About Me Page**:
- First-person bio (LinkedIn-derived placeholder)
- Headshot placeholder image
- Skill badges: CX AI, Contact Centers, Leadership, Strategy
- "Work with me" CTA button (mailto)

**Blog Post Pages**:
- Auto-generated Table of Contents from headings
- Reading time estimate
- Publish date
- Tag pills
- Related posts by tag
- Next/Previous navigation
- ShareBar (copy link, Twitter, LinkedIn)

**Projects Page**:
- Project cards showing: title, short outcome/metric, tags
- Grid layout
- Click to open detailed project page

**Project Detail Pages**:
- Full project description
- Outcomes/metrics prominently displayed
- Auto-generated TOC
- Related projects

### Search & Navigation
- Lightweight client-side search (FlexSearch)
- Scoped within each blog index page
- Search over titles and descriptions
- Pagination controls on blog indexes

## Accessibility Requirements
- Focus states on all interactive elements
- Skip-to-content link
- Reduced-motion support for all animations
- WCAG AA contrast compliance
- Semantic HTML structure

## Images

### Hero Images
- **Home Page**: Large hero image for featured story
- **Blog Posts**: Featured images for all posts (Unsplash placeholders)
- **About Page**: Professional headshot placeholder
- **Projects**: Project-specific imagery where relevant
- **Fallback**: `/public/og-default.png` for Open Graph

### Image Treatment
- Maintain consistent aspect ratios in card grids
- Subtle image overlays on cards to ensure text readability
- Responsive image sizing

## Content Architecture

### Seeded Content (Generate Placeholder Content)

**Tech Blog** (12 posts):
- Topics: CX AI, contact center platforms, leadership-in-tech, vendor comparisons
- Backdated across last 12-18 months
- Include tags, excerpts, featured images

**Personal Blog** (8 posts):
- Topics: workflows, productivity, travel gear, YETI fandom
- Backdated across last 12-18 months
- Include tags, excerpts, featured images

**Projects** (6 projects):
- Brief descriptions with outcomes/metrics
- Example: "AI callback app reduced hold time by 27%"
- Tags for categorization

**Featured Content**:
- Mark 2 posts as "featured" for home page hero rotation

## SEO & Metadata
- Unique title and description per page
- Canonical tags
- Sitemap and robots.txt
- Open Graph tags for social sharing
- JSON-LD structured data for blog posts

## Quality Standards
- Lighthouse-optimized (performance, accessibility, best practices)
- No TypeScript errors or console warnings
- Smooth, subtle transitions throughout
- Looks excellent from 360px mobile to desktop
- Production-ready code quality