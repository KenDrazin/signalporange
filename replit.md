# Signal Orange - Personal Blog Platform

## Overview

Signal Orange is a personal blog and portfolio site for Ken Drazin, focused on CX AI, contact center innovation, and technology leadership. The platform features a modern, magazine-style design with glassmorphism aesthetics inspired by Wired.com and Gizmodo, combined with Apple iOS liquid glass styling.

The application serves as a content platform showcasing tech insights, personal reflections, and professional projects with an emphasis on visual hierarchy, accessibility, and user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Routing**: React-based SPA using Wouter for client-side routing. The application follows a component-based architecture with reusable UI components built on shadcn/ui and Radix UI primitives.

**Styling System**: TailwindCSS with custom design tokens for the "YETI King Crab Orange" brand color (#FF6A00) and comprehensive theming. Glassmorphism effects are implemented using backdrop-filter with graceful fallbacks. The design system supports both light and dark modes with automatic detection via `prefers-color-scheme` and manual toggle with localStorage persistence.

**State Management**: TanStack Query (React Query) handles server state management, data fetching, and caching. Query keys follow a RESTful pattern (e.g., `["/api/posts"]`, `["/api/posts/slug", slug]`).

**UI Components**: Comprehensive component library including HeroCard, PostCard, ProjectCard, SearchBar, Pagination, TOC (Table of Contents), ShareBar, ImageWithFallback, and more. All components are designed for accessibility with WCAG AA compliance, proper ARIA labels, and keyboard navigation support.

**Image Handling**: Robust image error handling system using the `ImageWithFallback` component to prevent broken images:
- Automatically detects when images fail to load
- Displays branded gradient fallback (YETI King Crab Orange) with post/project title
- Resets error state when image source changes (enables recovery on updates)
- Supports all standard img attributes via passthrough
- Used across PostCard, ProjectCard, and BlogPost hero images
- Ensures visual consistency and professional appearance even with image loading issues
- Priority loading option for above-the-fold images (eager loading, sync decoding)
- Responsive sizes attribute for optimized mobile/desktop image delivery

**Performance Optimizations**:
- Route Prefetching: RoutePrefetcher component preloads data for likely next pages on hover and during idle time
- Intelligent link detection filters internal links only (excludes external, query params, hashes)
- Uses requestIdleCallback for non-blocking prefetch of common routes (home, blog categories, projects)

**Stock Photo Integration**: Built-in Unsplash stock photo search for blog posts:
- StockPhotoSelector component with search and grid display
- Server-side proxy at `/api/stock-photos/search` keeps API key secure
- Available as third tab option when creating/editing blog posts (URL, Upload, Stock Photos)
- Landscape orientation photos for consistent blog imagery
- Attribution to Unsplash photographers included

### Backend Architecture

**Server Framework**: Express.js running on Node.js with ESM module support. The server handles API routes, serves the Vite-built frontend in production, and provides development middleware.

**API Design**: RESTful API with the following endpoints:
- `GET /api/posts` - Paginated list of all posts
- `GET /api/posts/category/:category` - Posts filtered by category (Tech Blog/Personal Blog)
- `GET /api/posts/slug/:slug` - Individual post by slug
- `GET /api/posts/featured` - Featured posts for homepage hero
- `GET /api/projects` - List of all projects
- `GET /api/projects/:slug` - Individual project details

**Pages**:
- `/` - Homepage with featured posts
- `/about` - About Me page
- `/blog/tech` - Tech Blog listing
- `/blog/personal` - Personal Blog listing
- `/blog/:category/:slug` - Individual blog post
- `/projects` - Projects listing
- `/projects/:slug` - Individual project detail
- `/podcast` - Podcast coming soon page (shows in nav with "Coming Soon" badge)
- `/ai-guide` - Free AI Learning Guide landing page with lead capture (toggleable via admin)
- `/ai-literacy` - AI Literacy for CX Leaders educational program overview
- `/ai-literacy/module/:id` - Individual AI Literacy modules (1-4)
- `/ai-literacy/complete` - Program completion page with certificate
- `/cx-book` - "The Richest Room" book landing page (Ken's CX/revenue intelligence book, Amazon link placeholder until live)
- `/ai-productivity` - AI for Everyday Productivity digital product landing page ($19.99)
- `/ai-productivity/free` - Free 10 AI prompts lead magnet with email capture
- `/ai-productivity/free/success` - Success page showing free prompts
- `/ai-productivity/checkout` - Checkout page that redirects to Stripe hosted checkout
- `/ai-productivity/confirmation` - Purchase confirmation with PDF download

**Data Layer**: Storage abstraction layer (`IStorage` interface) with `DbStorage` implementation using Drizzle ORM. This enables easy swapping of data sources while maintaining consistent API contracts.

**Stripe Integration**: Payment processing for digital products using stripe-replit-sync:
- Server initialization runs stripe-replit-sync migrations on startup
- Products/prices are created via seed scripts and synced to local PostgreSQL `stripe` schema
- Checkout sessions redirect to Stripe's hosted checkout page
- Purchase verification via session_id in success URL
- Webhook handler registered before express.json() middleware for proper payload handling
- API routes: `/api/stripe/create-checkout-session`, `/api/stripe/verify-purchase/:sessionId`, `/api/stripe/ai-productivity-price`

**Authentication & Security**: Secure admin authentication system for content management:
- Session-based authentication with PostgreSQL session storage (connect-pg-simple)
- Bcrypt password hashing with 10 salt rounds
- TOTP-based two-factor authentication (2FA) using speakeasy library
- Protected admin routes with middleware chain (requireAuth → requireTwoFactor)
- SameSite='lax' cookies for compatibility with production deployments
- httpOnly and secure cookies in production
- Trust proxy configuration (`app.set('trust proxy', 1)`) for Replit deployments to properly handle HTTPS and secure cookies
- All fetch calls include `credentials: "include"` for proper cookie transmission
- Input validation with Zod schemas on all admin endpoints
- Date validation to prevent Invalid Date storage
- SESSION_SECRET requirement enforced in production

**Admin Routes**:
- `POST /api/auth/login` - Username/password authentication
- `POST /api/auth/verify-2fa` - TOTP verification
- `POST /api/auth/setup-2fa` - Generate 2FA QR code (protected)
- `POST /api/auth/enable-2fa` - Enable 2FA after verification
- `POST /api/auth/logout` - Destroy session
- `POST /api/admin/posts` - Create new blog post (protected with 2FA)

**Admin Pages**:
- `/admin/login` - Login page with username/password
- `/admin/verify-2fa` - 2FA verification with TOTP code
- `/admin/setup-2fa` - First-time 2FA setup with QR code
- `/admin/dashboard` - Content management dashboard

**Paid User Authentication**: Separate authentication system for paid users to access AI training materials:
- Session-based authentication with PostgreSQL session storage
- Bcrypt password hashing for credentials
- Protected training materials routes with requirePaidUser middleware
- Access control based on isPaid status

**Paid User Routes**:
- `POST /api/paid-auth/login` - Email/password authentication
- `POST /api/paid-auth/logout` - Destroy session
- `GET /api/training-materials` - Get all training materials (protected)
- `GET /api/training-materials?category={category}` - Filter by category (protected)

**Training Portal Pages**:
- `/training/login` - Login page for paid users
- `/training` - Training materials download page with category filtering

### Database Schema

**ORM**: Drizzle ORM with Neon serverless PostgreSQL adapter, configured for edge runtime compatibility.

**Tables**:

**Admin Users Table**:
- id (serial, primary key)
- username (text, unique)
- passwordHash (text)
- twoFactorSecret (text, nullable)
- twoFactorEnabled (boolean, default false)

**Paid Users Table**:
- id (UUID, primary key)
- email (text, unique)
- passwordHash (text)
- name (text)
- isPaid (boolean, default true)
- createdAt (timestamp)

**Training Materials Table**:
- id (UUID, primary key)
- title (text)
- description (text)
- fileUrl (text)
- fileType (text) - pdf, video, doc, etc.
- category (text) - Fundamentals, Advanced, Use Cases, etc.
- tags (text array)
- createdAt (timestamp)

**Posts Table**:
- id (UUID, primary key)
- title, excerpt, content (text fields)
- image (URL string)
- category (Tech Blog or Personal Blog)
- slug (unique identifier for routing)
- date (timestamp)
- readTime (integer, minutes)
- tags (text array)
- featured (boolean flag)
- createdAt (timestamp)

**Projects Table**:
- id (UUID, primary key)
- title, description, outcome (text fields)
- metric (optional achievement metric)
- tags (text array)
- slug (unique identifier)
- image (optional URL)
- content (full project details)
- createdAt (timestamp)

**Page Views Table** (Analytics):
- id (serial, primary key)
- path (text, indexed) - URL path visited
- referrer (text, nullable) - HTTP referrer
- userAgent (text, nullable) - Browser user agent
- timestamp (timestamp, indexed) - When the view occurred

### Analytics System

**Page View Tracking**: Automatic tracking of all page views with bot filtering:
- PageViewTracker component logs views on route changes
- User agent filtering excludes common bots/crawlers
- Referrer and timestamp captured for analysis

**Analytics Dashboard** (Admin Only):
- `GET /api/admin/analytics?days=N` - Aggregated analytics data (7, 30, 90 day ranges)
- Returns total views, views by path, views by blog post with titles, views by day
- Bar chart visualization of daily views
- Top pages and top blog posts rankings
- Protected by admin authentication and 2FA

### Content Management

**Content Types**: 
- Tech Blog posts (CX AI, contact centers, leadership, vendor comparisons)
- Personal Blog posts (productivity, travel, gear reviews)
- Projects (professional work showcasing metrics and outcomes)
- Podcast (coming soon page with notification signup)

**Search & Discovery**: Client-side search implemented using text filtering across titles, excerpts, and tags. Scoped within category pages (Tech Blog vs Personal Blog).

**SEO Implementation**: Custom SEO component manages meta tags, Open Graph tags, and JSON-LD structured data. Each page has custom title, description, canonical URLs, and social sharing metadata.

### Design System

**Typography**: 
- Headlines: Inter Tight or similar condensed font for tight line-height, bold hierarchy
- Body: Inter or system UI stack
- Generous whitespace with condensed headline treatment

**Color System**:
- Primary brand: YETI King Crab Orange with full tonal scale (--crab-50 through --crab-900)
- Neutral grayscale foundation with high contrast
- Theme-aware CSS custom properties for light/dark modes

**Glassmorphism**: Semi-transparent panels with `backdrop-filter: blur(16px) saturate(120%)` applied to sticky header, category bars, and featured callouts. Includes fallback styling for unsupported browsers.

**Layout Patterns**:
- Magazine grid: Hero card + multi-column card grid with varied sizes
- Sticky navigation: Glass panel header with secondary category bar
- Mobile-first responsive design with breakpoint handling

## External Dependencies

### Core Framework & Build Tools
- **Vite**: Frontend build tool and dev server with React plugin
- **Express.js**: Backend server framework
- **TypeScript**: Type safety across frontend and backend
- **Wouter**: Lightweight client-side routing

### UI & Styling
- **TailwindCSS**: Utility-first CSS framework
- **Radix UI**: Headless UI components (@radix-ui/react-*)
- **shadcn/ui**: Component library built on Radix
- **class-variance-authority**: Component variant management
- **Lucide React**: Icon library

### Data & State Management
- **TanStack Query**: Server state management and data fetching
- **Drizzle ORM**: TypeScript ORM with Zod schema validation
- **@neondatabase/serverless**: Neon PostgreSQL driver with WebSocket support
- **Zod**: Runtime type validation and schema definition

### Development & Deployment
- **Replit-specific plugins**: 
  - @replit/vite-plugin-runtime-error-modal
  - @replit/vite-plugin-cartographer
  - @replit/vite-plugin-dev-banner
- **esbuild**: Production bundling for server code
- **drizzle-kit**: Database migrations and schema management

### Authentication & Security
- **bcryptjs**: Password hashing
- **speakeasy**: TOTP-based 2FA
- **qrcode**: QR code generation for 2FA setup
- **express-session**: Session management
- **connect-pg-simple**: PostgreSQL session store
- **@types/passport**: Type definitions for authentication

### Forms & Validation
- **React Hook Form**: Form state management
- **@hookform/resolvers**: Form validation resolvers

### Additional Libraries
- **date-fns**: Date formatting and manipulation
- **embla-carousel-react**: Carousel/slider functionality
- **cmdk**: Command palette component
- **nanoid**: Unique ID generation

### Font & Typography
- **Google Fonts**: Inter and Inter Tight font families via CDN

The application is optimized for Replit deployment with environment-specific configurations for development and production modes.