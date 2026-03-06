# Golden Era Restaurant

A sophisticated, high-end restaurant website inspired by Nobu's elegant design aesthetic, built with React.js, Tailwind CSS, and Node.js (Vite).

## Features

- 🎨 **Premium Dark Design** - Sophisticated black & gold color palette
- ⚛️ **React.js Architecture** - Modern component-based structure
- 📱 **Fully Responsive** - Seamless experience across all devices
- 🍽️ **Elegant Menu Display** - Showcase signature dishes with style
- 🔍 **Full-Width Search** - Smooth, minimal search experience
- 📅 **Reservation System** - Integrated booking form
- 🎯 **Smooth Animations** - Subtle transitions and hover effects
- 🎭 **Font Awesome Icons** - Clean, modern iconography
- ✨ **Luxury Aesthetic** - Inspired by world-class fine dining establishments

## Tech Stack

- **Frontend Framework**: React 18
- **Styling**: Tailwind CSS 3
- **Build Tool**: Vite
- **Runtime**: Node.js
- **Icons**: Font Awesome 6

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone or navigate to the project directory:
```bash
cd "Responsive Restaurant"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open in your browser at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Design Philosophy

This website is inspired by **Nobu Restaurants'** world-renowned design aesthetic:

- **Minimalist Elegance** - Clean layouts with strategic use of whitespace
- **Dark Sophistication** - Black backgrounds with gold accents for luxury feel
- **Premium Typography** - Serif fonts for elegance, sans-serif for readability
- **High-Quality Imagery** - Full-width hero sections with stunning food photography
- **Subtle Interactions** - Smooth transitions and refined hover states
- **Contemporary Luxury** - Modern design that respects traditional fine dining

## Project Structure

```
Responsive Restaurant/
├── src/
│   ├── components/
│   │   ├── Header.jsx      # Premium header with nav & reservation
│   │   ├── Sidebar.jsx     # Mobile navigation drawer
│   │   ├── Hero.jsx        # Full-screen hero with overlay
│   │   ├── Menu.jsx        # Signature dishes showcase
│   │   ├── Experience.jsx  # About section with stats
│   │   └── Footer.jsx      # Complete footer with contact info
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # React entry point
│   └── index.css           # Global styles with Tailwind
├── index.html              # HTML entry point
├── package.json            # Dependencies
├── tailwind.config.js      # Custom Nobu-inspired theme
├── vite.config.js          # Vite configuration
└── README.md               # This file
```

## Features Overview

### Sophisticated Design
- **Color Palette**: Deep blacks, charcoal grays, and luxurious gold accents
- **Typography**: Playfair Display (serif) for headings, Inter for body text
- **Spacing**: Generous whitespace for premium feel
- **Animations**: Smooth, subtle transitions throughout

### Components

#### Header
- **Elegant branding** with serif typography
- **Desktop navigation** with hover states
- **Full-width search overlay** - expands from header
- **Reservation form** - sophisticated booking interface
- **Minimal icons** - shopping bag and search
- **Sticky positioning** with backdrop blur

#### Sidebar (Mobile)
- **Slide-out drawer** with overlay
- **Clean navigation** links
- **Reserve CTA** button
- **Backdrop blur** effect

#### Hero Section
- **Full-screen** immersive hero
- **Large hero image** with gradient overlay
- **Centered content** with serif headings
- **Dual CTAs** - View Menu & Reserve Table
- **Scroll indicator** animation

#### Menu Section
- **Signature dishes** with premium presentation
- **3-column grid** layout (responsive)
- **Hover effects** - subtle image zoom
- **High-quality** food photography
- **Elegant pricing** display
- **View Full Menu** CTA

#### Experience Section
- **Two-column layout** - text + image
- **Philosophy statement** about the restaurant
- **Statistics showcase** - years, dishes, guests, awards
- **Decorative elements** - gold borders

#### Footer
- **Comprehensive links** - About, Menu, Reservations, etc.
- **Contact information** - Address, phone, email
- **Opening hours** display
- **Social media** links
- **Privacy & Terms** links

## Customization

### Colors
Edit `tailwind.config.js` to customize the sophisticated color palette:
```js
colors: {
  'nobu-black': '#0a0a0a',      // Deep black background
  'nobu-dark': '#1a1a1a',       // Dark sections
  'nobu-grey': '#2a2a2a',       // Subtle borders
  'nobu-gold': '#d4af37',       // Luxury gold accents
  'nobu-light-gold': '#e5c158', // Hover gold
  'nobu-cream': '#f5f5f0',      // Text color
}
```

### Typography
Change fonts in `tailwind.config.js`:
```js
fontFamily: {
  'sans': ['Inter', 'system-ui', 'sans-serif'],    // Body text
  'serif': ['Playfair Display', 'Georgia', 'serif'], // Headings
}
```

### Menu Items
Edit `src/components/Menu.jsx` to modify signature dishes, descriptions, and pricing.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal and commercial use.

## Original Version

The original HTML/CSS/JS version has been converted to this modern React + Tailwind CSS implementation while maintaining all original functionality and design.
