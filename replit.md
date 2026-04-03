# Signal Orange - Personal Blog Platform

## Overview
Signal Orange is Ken Drazin's personal blog and portfolio, focusing on CX AI, contact center innovation, and technology leadership. It features a modern, magazine-style design inspired by leading tech publications, emphasizing visual hierarchy, accessibility, and user experience. The platform aims to showcase tech insights, personal reflections, and professional projects, acting as a comprehensive content hub.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
The frontend is a React-based SPA utilizing Wouter for routing and a component-based architecture built with shadcn/ui and Radix UI. Styling is managed with TailwindCSS, featuring a custom "YETI King Crab Orange" brand color and glassmorphism effects. It supports both light and dark modes. TanStack Query handles server state, data fetching, and caching. Key UI components include HeroCard, PostCard, ProjectCard, and an advanced ImageWithFallback system for robust image handling. Performance is optimized with route prefetching, and content creation includes an Unsplash stock photo integration.

### Backend
The backend runs on Express.js (Node.js), providing a RESTful API for posts and projects. It serves the frontend in production and includes secure admin authentication with session management, bcrypt hashing, and TOTP-based two-factor authentication. A separate authentication system exists for paid users accessing training materials. Data is managed via a `IStorage` abstraction layer with `DbStorage` using Drizzle ORM.

### Pages
The platform includes a homepage, "About Me" page, dedicated blog categories (Tech/Personal), individual blog/project detail pages, and several specialized landing pages for upcoming podcasts, AI guides, and digital products, with Stripe integration for product sales. Admin pages provide login, 2FA setup, and a content management dashboard. Paid user pages include a login and training material portal.

### Database Schema
Drizzle ORM with Neon serverless PostgreSQL adapter is used. Key tables include Admin Users, Paid Users, Training Materials, Posts, Projects, and Page Views for analytics.

### Analytics
An automatic page view tracking system logs views with bot filtering. An admin-only analytics dashboard provides aggregated data, including total views, views by path, and daily views, visualized with charts and rankings.

### Content Management & SEO
The platform supports Tech Blog posts, Personal Blog posts, and Projects. It features client-side search, custom SEO implementation with meta tags, Open Graph, and JSON-LD for each page. A structured footer provides comprehensive navigation.

### Design System
The design system uses Inter Tight and Inter fonts for typography. The primary brand color is YETI King Crab Orange. Glassmorphism is applied to key UI elements like the sticky header. The layout uses a magazine grid and sticky navigation, with a mobile-first responsive design.

## External Dependencies

### Core Framework & Build Tools
- **Vite**: Frontend build tool
- **Express.js**: Backend framework
- **TypeScript**: Language
- **Wouter**: Client-side routing

### UI & Styling
- **TailwindCSS**: CSS framework
- **Radix UI**: Headless UI components
- **shadcn/ui**: Component library
- **Lucide React**: Icons

### Data & State Management
- **TanStack Query**: Server state management
- **Drizzle ORM**: TypeScript ORM
- **@neondatabase/serverless**: PostgreSQL driver
- **Zod**: Validation

### Development & Deployment
- **Replit-specific plugins**: For runtime error modal, cartographer, dev banner
- **esbuild**: Server bundling
- **drizzle-kit**: Database migrations

### Authentication & Security
- **bcryptjs**: Password hashing
- **speakeasy**: TOTP 2FA
- **qrcode**: QR code generation
- **express-session**: Session management
- **connect-pg-simple**: PostgreSQL session store

### Forms & Validation
- **React Hook Form**: Form management
- **@hookform/resolvers**: Form validation

### Additional Libraries
- **date-fns**: Date utilities
- **embla-carousel-react**: Carousel functionality
- **cmdk**: Command palette
- **nanoid**: ID generation

### Font & Typography
- **Google Fonts**: Inter and Inter Tight