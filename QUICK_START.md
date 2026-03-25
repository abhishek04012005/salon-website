# Quick Start Guide

## 1. Installation

```bash
# Navigate to project directory
cd /home/abhishek/Work/ditvi-technologies/salon

# Install dependencies
npm install
```

## 2. Development

```bash
# Start development server
npm run dev

# Open browser at http://localhost:3000
```

## 3. Customization

### Update Salon Information
Edit `public/data/salon.json`:

```json
{
  "salon": {
    "name": "Your Salon Name",
    "phone": "+91 XXXXX XXXXX",
    "email": "contact@yoursalon.com",
    "location": "Your City, State",
    "hours": "Mon–Sat: 10am–8pm"
  }
}
```

### Update Services
Edit services array in `salon.json`:

```json
{
  "services": [
    {
      "id": 1,
      "icon": "✂️",
      "name": "Your Service",
      "description": "Description here",
      "price": "₹1,500",
      "priceLabel": "onwards"
    }
  ]
}
```

### Update Testimonials
Add testimonials to the array:

```json
{
  "testimonials": [
    {
      "id": 1,
      "text": "Customer feedback",
      "author": "Customer Name",
      "title": "Client Type",
      "avatar": "C",
      "rating": 5
    }
  ]
}
```

## 4. Component Usage

All components are located in `/components` directory:

- `Navigation.tsx` - Navigation bar
- `Hero.tsx` - Hero section
- `About.tsx` - About section
- `Services.tsx` - Services grid
- `Process.tsx` - Journey steps
- `Gallery.tsx` - Photo gallery
- `Testimonials.tsx` - Client testimonials
- `Booking.tsx` - Appointment form
- `Footer.tsx` - Footer

Each component has a corresponding `.module.css` file for styling.

## 5. Building for Production

```bash
# Build production version
npm run build

# Start production server
npm run start
```

## 6. Responsive Design

The site is fully responsive:
- Desktop: Full layout
- Tablet (1024px): 2-column services grid
- Mobile (768px): Single column layouts, hamburger menu

## 7. Styling

### Global Colors (in `app/globals.css`)
```css
--gold: #c9a96e
--gold-light: #e8d5a3
--gold-dark: #a07840
--cream: #faf7f2
--dark: #1a1410
--text: #3a2e1e
--muted: #8a7a66
```

### Component Styles
Each component has scoped CSS in its `.module.css` file preventing style conflicts.

## 8. Adding New Components

1. Create component file: `components/MyComponent.tsx`
2. Create styles: `components/MyComponent.module.css`
3. Add data to `public/data/salon.json`
4. Import and use in `app/page.tsx`

Example:

```tsx
import MyComponent from '@/components/MyComponent';

export default function Home() {
  return (
    <main>
      <MyComponent data={myData} />
    </main>
  );
}
```

## 9. Smooth Scrolling

All internal links automatically support smooth scrolling:
```tsx
<a href="#services">Go to Services</a>
```

## 10. Contact & Support

All contact information is in `public/data/salon.json` and displayed in footer.

---

**Next Steps:**
1. Run `npm install`
2. Run `npm run dev`
3. Edit `public/data/salon.json` with your salon info
4. Customize colors in `app/globals.css` if needed
5. Deploy to Vercel or your hosting platform
