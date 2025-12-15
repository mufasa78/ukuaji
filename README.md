# 🌾 Ukuaji Agrovet Distributors

> Premium Agricultural Solutions for Modern Kenyan Farmers

[![Next.js](https://img.shields.io/badge/Next.js-14.2.23-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.23-FF0055?style=for-the-badge&logo=framer)](https://www.framer.com/motion/)

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Design System](#design-system)
- [Components](#components)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## 🎯 About

Ukuaji Agrovet Distributors is a leading supplier of premium agricultural solutions in Murang'a, Kenya. This modern, responsive website showcases our comprehensive range of products and services, from animal feeds and veterinary medicines to agrochemicals, seeds, and fertilizers.

**Established:** 2008  
**Location:** Murang'a, Kenya  
**Mission:** Nurturing Growth Together

## ✨ Features

### 🎨 Modern Design
- **Glassmorphism UI** with backdrop blur effects
- **Smooth animations** powered by Framer Motion
- **Responsive design** optimized for all devices
- **Dark theme** with gold accent colors
- **Professional typography** using Geist and Manrope fonts

### 📱 Mobile-First Experience
- **Progressive Web App (PWA)** capabilities
- **Touch-optimized** interactions
- **Safe area support** for devices with notches
- **Slide-in mobile navigation**
- **Optimized performance** on mobile networks

### 🚀 Performance & SEO
- **Server-side rendering** with Next.js 14
- **Optimized images** with Next.js Image component
- **SEO-friendly** meta tags and structured data
- **Fast loading times** with code splitting
- **Accessibility compliant** (WCAG 2.1)

### 🎭 Interactive Elements
- **Parallax scrolling** effects
- **Hover animations** and micro-interactions
- **Smooth page transitions**
- **Dynamic navigation** that adapts on scroll
- **Animated statistics** and counters

## 🛠 Tech Stack

### Frontend
- **[Next.js 14](https://nextjs.org/)** - React framework with App Router
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Framer Motion](https://www.framer.com/motion/)** - Animation library

### UI Components
- **[Radix UI](https://www.radix-ui.com/)** - Headless UI components
- **[Lucide React](https://lucide.dev/)** - Beautiful icons
- **[Class Variance Authority](https://cva.style/)** - Component variants

### Development Tools
- **[Prettier](https://prettier.io/)** - Code formatting
- **[ESLint](https://eslint.org/)** - Code linting
- **[PostCSS](https://postcss.org/)** - CSS processing

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.0 or later
- **npm**, **yarn**, or **pnpm**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/ukuaji-agrovet.git
   cd ukuaji-agrovet
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Code formatting
npm run format

# Linting
npm run lint
```

## 📁 Project Structure

```
ukuaji-agrovet/
├── public/                 # Static assets
│   ├── images/            # Image assets
│   ├── ukuaji.ico         # Favicon
│   ├── ukuaji.png         # Logo
│   └── manifest.json      # PWA manifest
├── src/
│   ├── app/               # Next.js App Router
│   │   ├── globals.css    # Global styles
│   │   ├── layout.tsx     # Root layout
│   │   └── page.tsx       # Home page
│   ├── components/        # React components
│   │   ├── ui/           # Reusable UI components
│   │   ├── Navigation.tsx # Main navigation
│   │   ├── HeroSection.tsx# Hero section
│   │   └── ...           # Other components
│   └── lib/              # Utility functions
│       └── utils.ts      # Helper utilities
├── tailwind.config.ts    # Tailwind configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies and scripts
```

## 🎨 Design System

### Color Palette

```css
/* Primary Colors */
--dark: #0D0D0D          /* Main background */
--light: #F5F2EB         /* Text and UI elements */
--gold: #C4A35A          /* Accent and CTAs */
--gold-light: #D4B86A    /* Hover states */
--gold-dark: #A48940     /* Active states */

/* Secondary Colors */
--earth: #8B7355         /* Natural tones */
--sage: #7A8B6E          /* Organic feel */
--terracotta: #C17F59    /* Warm accents */
--cream: #FAF7F0         /* Soft backgrounds */
--charcoal: #1A1A1A      /* Deep contrast */
```

### Typography

```css
/* Font Families */
--font-display: 'Manrope', sans-serif    /* Headings and display text */
--font-heading: 'Manrope', sans-serif    /* Section headings */
--font-body: 'Geist', sans-serif         /* Body text and UI */

/* Font Sizes */
--text-display-xl: clamp(4rem, 15vw, 12rem)
--text-display-lg: clamp(3rem, 10vw, 8rem)
--text-display-md: clamp(2rem, 6vw, 5rem)
```

### Spacing & Layout

- **Container max-width:** 1600px
- **Grid system:** CSS Grid with Tailwind utilities
- **Breakpoints:** Mobile-first responsive design
- **Spacing scale:** Tailwind's default spacing scale

## 🧩 Components

### Core Components

#### Navigation
- **Responsive navbar** with glassmorphism effect
- **Mobile slide-in menu** with contact information
- **Smooth scroll animations** and hover effects
- **Dynamic styling** based on scroll position

#### Hero Section
- **Parallax background** with overlay effects
- **Animated typography** with text shadows
- **Statistics counter** with motion effects
- **Call-to-action buttons** with hover animations

#### UI Components
- **Button variants** with different styles and sizes
- **Card components** with consistent styling
- **Form elements** with validation states
- **Modal dialogs** and overlays

### Component Architecture

```typescript
// Example component structure
interface ComponentProps {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  children: React.ReactNode
}

export function Component({ variant = 'primary', size = 'md', className, children }: ComponentProps) {
  return (
    <motion.div
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {children}
    </motion.div>
  )
}
```

## 🌐 Deployment

### Vercel (Recommended)

1. **Connect your repository** to Vercel
2. **Configure build settings:**
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

3. **Set environment variables** (if needed)
4. **Deploy** automatically on push to main branch

### Other Platforms

- **Netlify:** Configure build settings and deploy
- **AWS Amplify:** Connect repository and configure
- **Docker:** Use the included Dockerfile for containerization

### Build Optimization

```bash
# Analyze bundle size
npm run build
npm run analyze

# Performance audit
npm run lighthouse
```

## 🤝 Contributing

We welcome contributions to improve the Ukuaji Agrovet website!

### Development Workflow

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**
4. **Test thoroughly**
5. **Commit with conventional commits**
   ```bash
   git commit -m "feat: add amazing feature"
   ```
6. **Push to your branch**
7. **Open a Pull Request**

### Code Standards

- **TypeScript** for type safety
- **Prettier** for code formatting
- **ESLint** for code quality
- **Conventional Commits** for commit messages
- **Component documentation** with JSDoc

### Testing

```bash
# Run tests
npm run test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## 📄 License

This project is proprietary software owned by **Ukuaji Agrovet Distributors**.

**Copyright © 2024 Ukuaji Agrovet Distributors. All rights reserved.**

---

## 📞 Contact

**Ukuaji Agrovet Distributors**
- 📍 **Location:** Murang'a, Kenya
- 📞 **Phone:** +254 713 219276
- 📧 **Email:** info@ukuajiagrovet.com
- 🌐 **Website:** [ukuajiagrovet.com](https://ukuajiagrovet.com)

---

<div align="center">

**Built with ❤️ for Kenyan Farmers**

*Nurturing Growth Together Since 2008*

</div>