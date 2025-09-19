# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

TeamService Costa is an administrative management system for service operations, built as a Next.js application with TypeScript and Tailwind CSS. The system manages service orders, equipment tracking, customer information, warranties, and maintenance schedules.

## Common Development Commands

### Development Server
```bash
# Start development server with Turbopack (recommended)
npm run dev
# or
pnpm dev
# or 
yarn dev
```

### Building and Production
```bash
# Build the application with Turbopack
npm run build
# or
pnpm build

# Start production server
npm run start
# or
pnpm start
```

### Linting
```bash
# Run ESLint
npm run lint
# or
pnpm lint
```

### Testing Individual Components
When developing or testing specific components, you can navigate directly to routes:
- Login: `http://localhost:3000`
- Admin Panel: `http://localhost:3000/paneladmin`

## Architecture and Code Structure

### Application Architecture
The application follows Next.js 15 App Router pattern with a modular component-based architecture:

- **Frontend Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS v4 with dark mode support
- **TypeScript**: Strict TypeScript configuration
- **State Management**: React Context API for themes and notifications
- **Icons**: Lucide React for consistent iconography

### Key Architectural Patterns

#### Theme System
The application uses a custom theme provider that:
- Supports light/dark mode switching with persistence
- Uses CSS classes and data attributes for theming
- Provides a `useTheme` hook for theme-aware components
- Stores theme preference in localStorage with key `teamservice-theme`

#### Notification System
Centralized notification management through:
- `NotificationContext` for global state
- Typed notification system with specific types for orders, warranties, alerts
- Auto-removal capability with configurable duration
- Specialized hooks like `useOrderNotifications()` for domain-specific notifications

#### Component Organization
```
src/
├── app/                     # Next.js App Router pages
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Login page
│   └── paneladmin/         # Admin panel pages
├── components/             # Reusable UI components
│   ├── ThemeProvider.tsx   # Global theme management
│   ├── NotificationBell.tsx # Notification UI components
│   └── paneladmin/         # Admin-specific components
├── contexts/               # React Context providers
├── types/                  # TypeScript type definitions
└── public/                 # Static assets
```

### Admin Panel Structure
The admin panel (`/paneladmin`) is a single-page application with:
- **Sidebar Navigation**: Collapsible sidebar with nested menu items
- **Section-Based Routing**: Client-side routing between different admin sections
- **Modal System**: Reusable modal components for detailed views
- **Dashboard**: Statistics cards with drill-down capabilities

### Key Components and Their Responsibilities

#### Dashboard Component
- Displays service statistics in card format
- Provides modal popups for detailed list views
- Handles section navigation through props
- Contains mock data for orders, repairs, maintenance schedules

#### Sidebar Component
- Manages navigation state and active sections
- Supports hierarchical menus (main items + submenus)
- Responsive design for mobile/desktop
- Theme-aware styling

#### Theme System Components
- `ThemeProvider`: Global theme state and persistence
- `ThemeToggle`/Theme buttons: UI controls for theme switching
- `ThemeInitializer`: Handles SSR hydration for themes

### Data Flow Patterns

#### Section Navigation
Uses callback pattern where parent components pass `onSectionChange` functions to child components for navigation state management.

#### Notification Flow
1. Components use `useOrderNotifications()` or `useNotifications()`
2. Actions trigger `addNotification()` with typed data
3. `NotificationBell` displays count and list
4. Auto-removal or manual dismissal handles cleanup

## Development Guidelines

### Component Development
- All admin components should accept theme-aware styling
- Use the established `theme === 'light' ? '...' : '...'` pattern for conditional styling
- New sections should follow the existing modal pattern for detailed views
- Components should be responsive and work on mobile/desktop

### Adding New Admin Sections
1. Add menu item to `menuItems` array in `Sidebar.tsx`
2. Create component in `src/components/paneladmin/`
3. Add case to `renderActiveSection()` switch in `paneladmin/page.tsx`
4. Follow established patterns for theming and responsive design

### Styling Conventions
- Use Tailwind CSS classes exclusively
- Follow the established dark/light theme patterns
- Maintain consistent spacing and layout patterns
- Use existing color schemes (slate for light, gray for dark)

### State Management
- Use React Context for global state (themes, notifications)
- Use local component state for UI interactions
- Pass data through props for component communication
- Use callback patterns for parent-child communication

### Type Safety
- All new features should be fully typed
- Add types to `src/types/` for domain objects
- Use TypeScript strict mode features
- Extend existing interfaces rather than creating new ones when possible

## Important Files and Configurations

### Configuration Files
- `next.config.ts`: Next.js configuration (minimal setup)
- `tailwind.config.js`: Tailwind CSS with dark mode enabled
- `tsconfig.json`: TypeScript configuration with path aliases
- `eslint.config.mjs`: ESLint configuration for Next.js

### Key Directories
- `public/img/`: Contains logo and background images
- `src/app/globals.css`: Global styles and CSS custom properties
- `src/types/notifications.ts`: Core notification type definitions

## Development Context

### Current Implementation Status
The application currently has:
- ✅ Login page with theme switching
- ✅ Admin panel framework with navigation
- ✅ Dashboard with service statistics
- ✅ Theme system with persistence
- ✅ Notification system architecture
- 🚧 Most admin sections show "in development" placeholders
- 🚧 No backend integration (uses mock data)

### Technology Stack
- **Framework**: Next.js 15 with Turbopack
- **Language**: TypeScript (ES2017 target)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React, Heroicons
- **State**: React Context API
- **Package Manager**: npm/pnpm supported