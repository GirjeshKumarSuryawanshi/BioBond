# Marriage Bio Data Generator

## Overview

A full-stack web application for creating professional marriage bio data profiles. The application features a React.js frontend with shadcn/ui components and a Node.js/Express backend. Users can fill out multi-step forms with personal details, educational information, family background, and preferences, upload profile photos, choose from multiple professional templates, and generate PDFs for sharing on social platforms.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript, using Vite as the build tool and development server
- **UI Framework**: shadcn/ui component library built on top of Radix UI primitives with Tailwind CSS for styling
- **State Management**: React Query (TanStack Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation via @hookform/resolvers
- **Styling**: Tailwind CSS with custom CSS variables for theming, PostCSS for processing

### Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful API with endpoints for biodata CRUD operations and file uploads
- **File Upload**: Multer middleware for handling image uploads with validation for JPEG/PNG formats
- **Storage**: In-memory storage implementation with interface abstraction for future database integration
- **Validation**: Zod schemas shared between frontend and backend for type safety

### Data Storage Solutions
- **Current Implementation**: In-memory storage using Map data structure with UUID-based identifiers
- **Database Schema**: Drizzle ORM configured for PostgreSQL with comprehensive biodata schema including personal, educational, family, and lifestyle fields
- **Future Migration Path**: Ready to migrate to PostgreSQL database using the existing Drizzle configuration

### Authentication and Authorization
- **Current Status**: No authentication system implemented
- **Session Management**: Express session configuration ready for PostgreSQL session store using connect-pg-simple

### Template System
- **Template Engine**: Three built-in templates (Classic Blue, Elegant Purple, Modern Gold) with theme-aware styling
- **Preview System**: Real-time preview updates as users fill out forms
- **PDF Generation**: Placeholder implementation ready for jsPDF or similar library integration

## External Dependencies

### Core Technologies
- **Database**: Neon Database (PostgreSQL) configured via DATABASE_URL environment variable
- **ORM**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **Build Tools**: Vite for frontend bundling, esbuild for backend compilation

### UI and Styling
- **Component Library**: Radix UI primitives for accessible, unstyled components
- **CSS Framework**: Tailwind CSS with shadcn/ui design system
- **Icons**: Font Awesome for iconography, Lucide React for component icons
- **Fonts**: Google Fonts (Inter) for typography

### Development and Deployment
- **Runtime**: Node.js with ES modules
- **Development**: Replit-specific plugins for hot reloading and error handling
- **File Processing**: Multer for multipart form data handling
- **Utilities**: date-fns for date manipulation, clsx for conditional CSS classes

### Planned Integrations
- **Cloud Storage**: Cloudinary integration planned for image storage
- **PDF Generation**: jsPDF or PDFKit for generating downloadable biodata PDFs
- **Social Sharing**: WhatsApp, Facebook, Instagram, and email sharing capabilities
- **Session Management**: PostgreSQL-backed sessions for user state persistence