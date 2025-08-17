# Abakar's Portfolio Website

## Overview

A production-ready full-stack portfolio website built for Abakar Mahamat Mallah, featuring a modern React frontend with Express.js backend. The application serves as a personal showcase for professional experience, projects, and blog content. It includes a comprehensive admin dashboard with complete CRUD operations for content management and integrates with Replit's authentication system for secure access control.

## Recent Changes (August 2025)
- **CRUD Operations Complete**: Added full UPDATE functionality to admin panel with edit forms for all entities
- **Message Management**: Implemented contact message display and management in admin panel
- **Asset Integration**: Successfully added AWS CCP certification badge with proper asset importing
- **Database Operations**: All CREATE, READ, UPDATE, DELETE operations tested and working
- **Authentication**: Secure admin access with Replit OpenID Connect integration

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite for build tooling
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Theme System**: Custom theme provider supporting light/dark modes with CSS variables
- **Form Handling**: React Hook Form with Zod validation schemas

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Authentication**: Replit's OpenID Connect integration with Passport.js
- **Session Management**: Express sessions with PostgreSQL store
- **API Design**: RESTful endpoints with consistent error handling middleware

### Database Design
- **Primary Database**: PostgreSQL via Neon Database service
- **Schema Management**: Drizzle Kit for migrations and schema generation
- **Key Tables**:
  - Users (required for auth integration)
  - Projects (portfolio showcase items)
  - Blog posts (content management)
  - Contact messages (form submissions)
  - Sessions (authentication state)
  - CV files (downloadable resume storage)

### Authentication & Authorization
- **Provider**: Replit OpenID Connect with automatic user provisioning
- **Session Storage**: PostgreSQL-backed sessions with configurable TTL
- **Route Protection**: Middleware-based authentication for admin routes
- **User Management**: Automatic user creation from OIDC claims

### API Structure
- **Authentication Routes**: `/api/auth/*` for login/logout/user info
- **Content Routes**: 
  - `/api/projects` - Project CRUD operations
  - `/api/blog` - Blog post management
  - `/api/contact` - Contact form submissions
  - `/api/cv` - CV file management
- **Error Handling**: Centralized error middleware with consistent response format
- **Request Logging**: Automatic API request/response logging for debugging

### Development Architecture
- **Build System**: Vite for frontend, esbuild for backend bundling
- **Development Server**: Vite dev server with HMR for frontend, tsx for backend
- **File Structure**: Monorepo with separate client/server/shared directories
- **TypeScript Configuration**: Shared types via shared directory with path mapping

## External Dependencies

### Core Infrastructure
- **Database**: Neon Database (PostgreSQL-compatible serverless database)
- **Authentication**: Replit OpenID Connect service for user authentication
- **Hosting**: Designed for Replit deployment environment

### Frontend Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form
- **UI Components**: Radix UI primitives with shadcn/ui component system
- **State Management**: TanStack React Query for API state
- **Styling**: Tailwind CSS with PostCSS processing
- **Icons**: Lucide React icon library
- **Date Handling**: date-fns for date manipulation

### Backend Dependencies
- **Web Framework**: Express.js with TypeScript support
- **Database**: Drizzle ORM with Neon serverless driver
- **Authentication**: Passport.js with OpenID Connect strategy
- **Session Management**: express-session with connect-pg-simple
- **Validation**: Zod schemas shared between frontend and backend
- **Security**: CORS handling and secure session configuration

### Development Tools
- **Build Tools**: Vite, esbuild, TypeScript compiler
- **Code Quality**: ESLint configuration (implied by project structure)
- **Development**: tsx for TypeScript execution, Replit-specific dev tools
- **Database Tools**: Drizzle Kit for schema management and migrations