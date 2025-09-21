# OKX Cryptocurrency Exchange Platform

## Overview

This is a full-stack cryptocurrency exchange platform built as a clone of the OKX exchange. The application provides a comprehensive trading environment with spot trading, P2P marketplace, market data visualization, and user authentication. The platform features a modern, responsive design with dark theme styling and multi-language support (Ukrainian, Russian, English).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and building
- **Routing**: Wouter for client-side navigation (lightweight alternative to React Router)
- **UI Components**: shadcn/ui component library with Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **State Management**: TanStack Query (React Query) for server state management and data fetching
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Internationalization**: Custom language context with support for Ukrainian, Russian, and English

### Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Development**: Hot reloading via Vite integration for full-stack development
- **API Design**: RESTful API structure with `/api` prefix for all backend routes
- **Storage Interface**: Abstract storage layer with in-memory implementation for development

### Data Storage Solutions
- **Database**: PostgreSQL with Neon Database as the cloud provider
- **ORM**: Drizzle ORM for type-safe database operations and migrations
- **Schema**: Comprehensive database schema including:
  - Users table with authentication fields
  - Cryptocurrencies table for market data
  - P2P listings for peer-to-peer trading
  - Orders table for trade execution
- **Development Storage**: In-memory storage implementation for rapid prototyping

### Component Architecture
- **Design System**: Consistent component library with variants and theming
- **Layout**: Responsive header/footer layout with mobile-first navigation
- **Pages**: Modular page components for Home, Markets, Trading, and P2P sections
- **Mock Data**: Comprehensive mock data system for development and testing

### Build and Deployment
- **Development**: Concurrent client and server development with hot reloading
- **Production Build**: Vite builds client assets, esbuild bundles server code
- **Static Assets**: Vite handles asset optimization and bundling
- **Environment**: Environment-specific configurations for development and production

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Neon Database client for PostgreSQL connections
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-kit**: Database migration and schema management tools

### UI and Styling
- **@radix-ui/***: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework with custom theming
- **class-variance-authority**: Type-safe variant API for component styling
- **lucide-react**: Modern icon library with consistent design

### Development Tools
- **@replit/vite-plugin-***: Replit-specific development enhancements
- **typescript**: Type safety across the entire application stack
- **tsx**: TypeScript execution for development server

### Authentication and Session Management
- **connect-pg-simple**: PostgreSQL session store for user sessions (configured but not yet implemented)

### Data Visualization
- **date-fns**: Date manipulation and formatting utilities
- **embla-carousel-react**: Smooth carousel components for UI interactions

The architecture emphasizes type safety, modern development practices, and scalability while maintaining a clean separation between frontend and backend concerns.