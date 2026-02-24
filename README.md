# Placement Readiness Platform

A modern web application built with React, Tailwind CSS, and React Router to help students prepare for placement assessments and mock interviews.

## 🎯 Features

- **Landing Page**: Hero section with feature highlights and clear call-to-action
- **Dashboard**: Overview of your placement preparation progress with key metrics
- **Practice Problems**: Solve coding challenges to improve your skills
- **Assessments**: Take mock assessments and track your performance
- **Resources**: Access learning materials and study guides
- **Profile Management**: Manage your user profile and personal information

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Color Scheme**: Indigo/Purple (Primary: hsl(245, 58%, 51%))

## 📦 Project Structure

```
src/
├── pages/
│   ├── Landing.tsx          # Landing page with hero and features
│   ├── Dashboard.tsx        # Main dashboard page
│   ├── Practice.tsx         # Practice problems page
│   ├── Assessments.tsx      # Assessments page
│   ├── Resources.tsx        # Resources and study materials
│   └── Profile.tsx          # User profile page
├── layouts/
│   └── DashboardLayout.tsx  # App shell with sidebar and header
├── App.tsx                  # Main app with routing
├── index.css                # Global styles and Tailwind imports
└── main.tsx                 # React entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to:
```
http://localhost:3000
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🎨 Customization

### Color Scheme
The primary color is defined in `tailwind.config.js`. To change the color scheme, update:
```javascript
colors: {
  primary: 'hsl(245, 58%, 51%)', // Modify this value
}
```

### Navigation Items
Edit the `navItems` array in [src/layouts/DashboardLayout.tsx](src/layouts/DashboardLayout.tsx) to add or modify navigation items.

### Pages
Create new pages in the `src/pages/` directory and add them to the routing configuration in [src/App.tsx](src/App.tsx).

## 📋 Available Routes

- `/` - Landing page
- `/dashboard` - Dashboard (requires sidebar layout)
- `/practice` - Practice problems (requires sidebar layout)
- `/assessments` - Assessments (requires sidebar layout)
- `/resources` - Resources (requires sidebar layout)
- `/profile` - User profile (requires sidebar layout)

## 🔄 responsive Design

The application is fully responsive and works seamlessly on:
- Desktop (1920px and above)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## 📝 License

This project is open source and available under the MIT License.
