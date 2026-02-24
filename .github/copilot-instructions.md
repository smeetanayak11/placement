# Placement Readiness Platform - Development Guide

## Project Overview

This is a React-based web application for placement preparation featuring a landing page, dashboard, and various learning modules.

## Technology Stack

- **React 18** with TypeScript for type-safe development
- **Vite** as the build tool for fast development
- **Tailwind CSS** for responsive UI styling
- **React Router v6** for client-side routing
- **Lucide React** for consistent icon library

## Project Structure

```
.
├── src/
│   ├── pages/           # Page components for each route
│   ├── layouts/         # Layout components (DashboardLayout)
│   ├── App.tsx          # Main app with route definitions
│   ├── main.tsx         # React DOM entry point
│   └── index.css        # Global styles and Tailwind imports
├── index.html           # HTML entry point
├── vite.config.ts       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Project dependencies
```

## Development Workflow

### Starting Development Server
```bash
npm run dev
```
Server runs on http://localhost:3000

### Building Production Bundle
```bash
npm run build
```
Output is in the `dist/` directory.

### Previewing Production Build
```bash
npm run preview
```

## Color System

**Primary Color**: `hsl(245, 58%, 51%)` (Indigo/Purple)

This color is used throughout the application for:
- Buttons and CTAs
- Active navigation states
- Accent elements
- Links and highlights

## Key Components

### Landing Page (`src/pages/Landing.tsx`)
- Hero section with heading and CTA
- Features grid with 3 cards using Lucide icons
- Global footer with copyright
- "Get Started" button navigates to dashboard

### DashboardLayout (`src/layouts/DashboardLayout.tsx`)
- Sidebar navigation with 5 routes
- Header with app title and user avatar
- Uses `<Outlet />` for nested routing
- Icons from lucide-react

### Placeholder Pages
- **Dashboard**: Stats overview
- **Practice**: Grid of practice problems
- **Assessments**: Assessment cards
- **Resources**: Learning resource list
- **Profile**: User profile form

## Routing Architecture

The app uses nested routing with React Router:
- `/` → Landing page (no layout)
- `/dashboard`, `/practice`, `/assessments`, `/resources`, `/profile` → All use DashboardLayout

## Styling Approach

- **Tailwind CSS** for all styling
- Responsive design with mobile-first approach
- Consistent spacing and color usage
- Hover states for interactive elements

## Common Tasks

### Adding a New Page
1. Create file in `src/pages/`
2. Add route in `App.tsx`
3. Add navigation link in `DashboardLayout.tsx` (if dashboard route)

### Adding Navigation Items
Edit the `navItems` array in `src/layouts/DashboardLayout.tsx`

### Modifying Colors
Update `tailwind.config.js` theme colors

## Browser Support

- Modern browsers with ES2020+ support
- Chrome, Firefox, Safari, Edge (latest versions)

## Performance Notes

- Code is optimized through Vite's bundling
- CSS is generated only for used Tailwind utilities
- React Router handles efficient route transitions

## Known Limitations

- Placeholder pages don't have functional features yet
- Profile form is a UI prototype (doesn't save data)
- No backend integration in current version

## Future Enhancements

- Backend API integration
- User authentication and authorization
- Persistent data storage
- Real problem solutions and grading
- Progress analytics and visualizations
- Real-time notifications
