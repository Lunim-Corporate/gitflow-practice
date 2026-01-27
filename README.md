# QVA | Premium Fashion Brand

> Experience fashion that balances bold contrast with timeless elegance.

## 🎯 Project Overview

QVA is a premium fashion brand landing page built with Next.js 16, featuring a striking black-and-white aesthetic inspired by high-end fashion design. This single-page application showcases the brand's philosophy through minimalist design and premium user experience.

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ installed
- Git installed
- npm, yarn, pnpm, or bun

### Setup

```bash
# Clone the repository
git clone <repository-url>
cd gitflow-practice

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📦 Tech Stack

- **Framework:** Next.js 16.1.4 with App Router
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4
- **UI Components:** shadcn/ui (Radix UI primitives)
- **State Management:** Zustand 5
- **Form Handling:** React Hook Form + Zod
- **Icons:** Lucide React
- **Fonts:** Inter, Playfair Display

## 📁 Project Structure

```
gitflow-practice/
├── public/
│   └── assets/
│       ├── hero-pattern.svg          # Background pattern for hero section
│       ├── fashion-item-1.svg        # Fashion silhouette assets (1-6)
│       ├── fashion-item-2.svg
│       ├── fashion-item-3.svg
│       ├── fashion-item-4.svg
│       ├── fashion-item-5.svg
│       └── fashion-item-6.svg
├── src/
│   ├── app/
│   │   ├── layout.tsx                # Root layout with font configuration
│   │   ├── page.tsx                  # Main landing page
│   │   ├── globals.css               # Global styles and design tokens
│   │   └── favicon.ico               # Site favicon
│   ├── components/
│   │   ├── FashionItem.tsx           # Fashion item display component
│   │   ├── Header.tsx                # Navigation header
│   │   ├── Footer.tsx                # Footer component
│   │   └── ui/                       # shadcn/ui component library
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── badge.tsx
│   │       ├── avatar.tsx
│   │       └── progress.tsx
│   └── lib/
│       └── store/
│           └── useTeamStore.ts       # Zustand state management
└── PROJECT_TASKS.md                  # Complete task inventory for team development
```

## 🎨 Design System

### Color Palette
- **Primary:** Pure Black (#000000) and Pure White (#FFFFFF)
- **Grayscale:** #F8F8F8, #EEEEEE, #666666, #333333
- **Accents:** Monochromatic scheme only

### Typography
- **Primary Font:** Inter (sans-serif) - Weights 400, 500, 600, 900
- **Secondary Font:** Playfair Display (decorative elements)
- **Line Heights:** Tight (1.1) for headings, Relaxed (1.75) for body

### Layout
- **Spacing:** Tailwind CSS scale-based system
- **Breakpoints:** Mobile-first responsive design
- **Containers:** Max-width 7xl with proper padding

## 🛠️ Development Guidelines

### Code Style
- Use TypeScript for all components
- Follow existing component patterns
- Maintain consistent naming conventions
- Use `@/` path aliases for imports

### Component Structure
```tsx
// Example component structure
import { useState } from "react";

interface ComponentProps {
  // Define props interface
}

export function ComponentName({ prop1, prop2 }: ComponentProps) {
  return (
    <div className="tailwind-classes">
      {/* Component content */}
    </div>
  );
}
```

### Commit Message Format
- One line per file change
- Clear, descriptive messages
- Present tense imperative mood

## 📱 Features

### Current Implementation
- ✅ Fixed header with navigation
- ✅ Hero section with call-to-action
- ✅ Collection showcase with fashion items
- ✅ Mobile-responsive design
- ✅ Premium black-and-white aesthetic
- ✅ Smooth hover animations
- ✅ Proper typography hierarchy

### Planned Enhancements
See `PROJECT_TASKS.md` for complete feature roadmap including:
- Multi-page navigation system
- E-commerce functionality
- User account system
- Advanced animations
- SEO optimization

## 🎯 Brand Philosophy

QVA represents the perfect balance between bold contrast and timeless elegance. Our designs celebrate the power of simplicity, letting premium materials and thoughtful construction speak for themselves.

## 🤝 Contributing

This project follows standard Git Flow practices:
1. Create feature branches from `develop`
2. Submit pull requests for code review
3. Ensure all tests pass before merging
4. Follow established coding standards

## 📄 License

This project is proprietary to QVA Fashion Brand. All rights reserved.

---

**Experience the intersection of bold contrast and timeless elegance.**