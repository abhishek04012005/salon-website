# LUMIÈRE — Luxury Salon Website

A modern Next.js 14 salon website built with TypeScript, featuring component-based architecture, individual CSS modules, and dynamically loaded salon data from JSON.

## Features

- ✨ **Component-Based Architecture**: Each section has its own component and dedicated CSS module
- 📱 **Fully Responsive**: Mobile-first design with breakpoints for all devices
- 🎨 **Custom CSS Modules**: Individual styling for each component
- 📊 **JSON Data Management**: All salon content defined in `public/data/salon.json`
- 🚀 **Next.js 14**: Latest Next.js with React 18
- 📘 **TypeScript**: Full TypeScript support for type safety
- ✨ **Interactive Features**: Smooth animations, drag-able gallery, custom cursor
- 📝 **Booking Form**: Functional appointment booking form with services

## Project Structure

```
salon/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles
├── components/
│   ├── Navigation.tsx      # Navigation bar
│   ├── Navigation.module.css
│   ├── Hero.tsx            # Hero section
│   ├── Hero.module.css
│   ├── Marquee.tsx         # Marquee section
│   ├── Marquee.module.css
│   ├── About.tsx           # About section
│   ├── About.module.css
│   ├── Services.tsx        # Services section
│   ├── Services.module.css
│   ├── Process.tsx         # Process section
│   ├── Process.module.css
│   ├── Gallery.tsx         # Gallery section
│   ├── Gallery.module.css
│   ├── Testimonials.tsx    # Testimonials section
│   ├── Testimonials.module.css
│   ├── Booking.tsx         # Booking form
│   ├── Booking.module.css
│   ├── Cursor.tsx          # Custom cursor
│   ├── Cursor.module.css
│   ├── Particles.tsx       # Particle animation
│   ├── Particles.module.css
│   └── Footer.tsx          # Footer
│       Footer.module.css
├── public/
│   └── data/
│       └── salon.json      # Salon configuration & content
├── package.json
├── tsconfig.json
├── next.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Open browser:**
   Navigate to `http://localhost:3000`

## Configuration

All salon content and configuration is managed through `public/data/salon.json`. Update this file to:

- Change salon name, phone, email, location
- Update hero section content
- Modify services offered
- Change testimonials
- Update footer information
- Customize all booking services

### Example JSON Structure

```json
{
  "salon": {
    "name": "LUMIÈRE",
    "phone": "+91 777 123 4567",
    "email": "hello@lumiere.in"
  },
  "services": [
    {
      "id": 1,
      "icon": "✂️",
      "name": "Precision Cuts",
      "price": "₹1,500"
    }
  ]
}
```

## Building for Production

```bash
npm run build
npm run start
```

## CSS Modules

Each component has its own CSS module for:
- Scoped styling (no global conflicts)
- Better maintainability
- Easy component reuse
- Type-safe className references

### CSS Variables

Global color scheme defined in `app/globals.css`:
- `--gold`: #c9a96e (Primary accent)
- `--cream`: #faf7f2 (Background)
- `--dark`: #1a1410 (Text/Background)
- `--muted`: #8a7a66 (Secondary text)

## Components Overview

### Navigation
Fixed navigation with scroll detection and mobile hamburger menu

### Hero
Full-screen hero section with animated orbs, custom SVG graphics, and CTA buttons

### About
Two-column layout with statistics and feature list

### Services
Six-card grid with hover effects and pricing

### Process
Four-step journey visualization with pulse animations

### Gallery
Horizontal scrollable gallery with drag support

### Testimonials
Auto-scrolling testimonials carousel with star ratings

### Booking
Complete appointment booking form with date and service selection

### Footer
Multi-column footer with links and social media

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Performance Optimizations

- CSS module scoping
- Intersection Observer for animations
- Optimized SVG graphics
- Lazy loading ready
- Next.js image optimization ready

## License

All rights reserved © 2026 Lumière Salon

## Support

For questions or issues, please contact hello@lumiere.in
