# Zapa Technologies Website

## Overview

Zapa Technologies is a professional, multi-page website for a premier software development company. The site showcases their custom software development services for retail, ecommerce, hospitality, and healthcare industries, along with marketing, workflow automation, and complete solution packages. Built as a modern, fully responsive web application using React with TypeScript, the site features a clean design with bold typography, generous whitespace, and a vibrant yellow/orange and navy blue color scheme.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server. The application follows a component-based architecture with a clear separation between pages, reusable components, and UI primitives.

**Routing**: Client-side routing implemented with Wouter, a lightweight alternative to React Router. Routes are defined centrally in `App.tsx` with five main pages: Home, Services, Portfolio, About, and Contact.

**State Management**: React Query (TanStack Query) for server state management and data fetching. Local component state managed with React hooks. No global state management library is used, keeping the architecture simple.

**Styling System**: 
- Tailwind CSS for utility-first styling with a custom configuration
- CSS variables for theming (light/dark mode support)
- shadcn/ui component library for pre-built, accessible UI components
- Custom design system based on modern agency websites (Stripe, Vercel, Linear)
- Typography using Google Fonts: Inter for body text and Space Grotesk for headlines
- Color palette: Primary yellow/orange (#FFB347, #FDB813), secondary navy blue (#003366, #0A2463), with white and black neutrals

**Component Structure**:
- Page components in `client/src/pages/` for each route
- Reusable components in `client/src/components/` (Navigation, Footer, HeroSection, ServiceCard, PortfolioCard, ContactForm, StatsSection)
- UI primitives in `client/src/components/ui/` from shadcn/ui
- Example components for development/testing in `client/src/components/examples/`

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript. The server uses ES modules (`type: "module"` in package.json).

**Server Structure**:
- Minimal API surface - routes registered in `server/routes.ts`
- In-development mode: Vite middleware for HMR and development features
- In production: Serves static built files from `dist/public`
- Custom request logging middleware that logs API calls with duration and response

**Development vs Production**:
- Development: Uses Vite dev server with middleware mode, HMR enabled
- Production: Build step compiles both client (Vite) and server (esbuild) into `dist/` directory
- Replit-specific plugins for development (cartographer, dev-banner, runtime-error-modal)

**Storage Layer**: Currently uses an in-memory storage implementation (`MemStorage` class) with a simple interface pattern. The storage system is designed to be swappable - currently stores user data but can be extended for other entities. Database schema is defined using Drizzle ORM but not yet connected to a live database.

### Data Storage Solutions

**ORM**: Drizzle ORM configured for PostgreSQL with schema definition in `shared/schema.ts`. The configuration expects a `DATABASE_URL` environment variable.

**Current Schema**: Minimal user table with id, username, and password fields. Zod schemas generated from Drizzle tables for validation.

**Migration Strategy**: Drizzle Kit configured to output migrations to `./migrations` directory. Push-based workflow using `db:push` script.

**Database Provider**: Configured to work with Neon Database serverless driver (`@neondatabase/serverless`), suitable for serverless deployments.

**Session Management**: Dependencies include `connect-pg-simple` for PostgreSQL-backed session storage, though not yet implemented in the codebase.

### Authentication and Authorization

Not currently implemented. Infrastructure exists (user schema, password field, session storage dependency) but no authentication routes or middleware are present. The storage interface includes user lookup methods suggesting future authentication implementation.

### External Dependencies

**UI Component Library**: shadcn/ui with Radix UI primitives for accessible, unstyled components. Extensive component set imported including dialogs, dropdowns, forms, navigation, tooltips, and more.

**Form Handling**: React Hook Form with Zod resolver for form validation. Used in ContactForm component.

**Styling & Design**:
- Tailwind CSS with PostCSS and Autoprefixer
- `class-variance-authority` for variant-based component styling
- `clsx` and `tailwind-merge` for conditional className utilities
- Google Fonts: Inter, Space Grotesk, DM Sans, Fira Code, Geist Mono, Architects Daughter

**Development Tools**:
- TypeScript for type safety
- Vite with React plugin for fast development and optimized builds
- esbuild for server bundling
- tsx for running TypeScript server code in development
- Replit-specific development plugins

**Date Utilities**: date-fns for date formatting and manipulation.

**Icons**: Lucide React for consistent, customizable icon components.

**Asset Management**: Static assets stored in `attached_assets/` directory with alias configured in Vite (`@assets`). Generated images for portfolio items, service illustrations, and hero backgrounds.

**Runtime**: Node.js with ES modules, requiring Node.js version that supports modern JavaScript features (async/await, optional chaining, etc.).