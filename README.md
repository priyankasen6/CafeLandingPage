# ☕ Time Headquarters - Café Landing Page

A beautiful, modern landing page for **Time Headquarters** café in Ujjain. Built with React, Vite, Tailwind CSS, and Swiper.js featuring smooth animations, pastel gradients, and responsive design.

## ✨ Features

- 🎨 **Beautiful Design** - Pastel color palette with amber, orange, and cream tones
- 🎭 **Smooth Animations** - Hover effects, scale transforms, and backdrop blur
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- 🖼️ **Image Sliders** - Swiper.js powered rooftop & food galleries with autoplay
- 🎯 **Glassmorphism** - Modern glass effect with backdrop blur
- ⚡ **Lightning Fast** - Built with Vite for optimal performance
- 🎨 **Gradient Backgrounds** - Unique gradient theme for each section

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd time-headquarters

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## 📂 Project Structure

```
time-headquarters/
├── src/
│   ├── App.jsx          # Main landing page component
│   ├── main.jsx         # React entry point
│   ├── index.css        # Global styles with Tailwind
│   └── HeroWithVideo.jsx # Hero component (optional)
├── public/              # Static assets
├── dist/                # Production build output
├── index.html           # HTML entry point
├── package.json         # Dependencies and scripts
├── tailwind.config.js   # Tailwind configuration
├── vite.config.js       # Vite configuration
└── README.md            # This file
```

## 🎨 Sections Overview

### 1. Hero Section
- Dynamic animated gradient background
- Glassmorphism card with café info
- Two CTA buttons (Explore Menu, Reserve Table)
- Info badges (Location, Hours, Rating)
- Hero image with hover zoom effect

### 2. About Section
- Gradient background with pastel colors
- Two-column layout (text + image)
- Feature highlights with checkmarks
- Hover scale effect on image

### 3. Interior Gallery
- Two-column image grid
- Overlay text on images
- Hover zoom effect (scale 1.1x)
- Gradient overlays on images

### 4. Rooftop Slider
- Swiper.js carousel with 4 images
- Dark red gradient background
- Navigation arrows and pagination dots
- Autoplay with 3s delay
- Responsive breakpoints

### 5. Menu Section
- Three category cards (Coffee, Dining, Desserts)
- Emoji icons for each category
- Sample menu items listed
- Hover scale effect (1.05x)
- Different gradient for each card

### 6. Food Slider
- Swiper.js carousel with 5 food images
- Amber gradient background
- "View Full Menu" CTA button
- Autoplay with 3.5s delay
- Responsive breakpoints

### 7. Events Section
- Two-column layout (text + image)
- Three event types with emoji icons
- Hover scale effect on image
- Orange gradient background

### 8. Features
- Three feature cards (WiFi, Pet Friendly, Events)
- Large emoji icons
- Hover scale effect
- Different gradient for each card

### 9. Reviews Section
- 4.1★ rating display with 2,404 reviews
- Four customer testimonials
- White cards with left border accent
- Backdrop blur effect

### 10. CTA Footer
- Large gradient background (amber to orange)
- Two CTA buttons
- Bold headline and tagline
- Hover effects on buttons

### 11. Footer
- Simple copyright text
- Dynamic year display

## 🎨 Color Palette

**Primary Colors:**
- Amber: `#d4a574`
- Orange: `#FF6B6B`
- Teal: `#4ECDC4`
- Cream: `#F7FFF7`
- Dark Gray: `#2F2F2F`

**Gradient Combinations:**
- Hero: Animated gradient with pastel tones
- About: `from-amber-50 via-orange-50 to-yellow-50`
- Rooftop: `from-red-950 via-rose-950 to-red-900`
- CTA: `from-amber-600 via-orange-600 to-yellow-600`

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite 5** - Build tool and dev server
- **Tailwind CSS 3** - Utility-first CSS framework
- **Swiper.js 12** - Touch slider library
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## 📦 Dependencies

```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "swiper": "^12.0.3"
}
```

## 🎯 Key Features Explained

### Swiper.js Integration
- Two sliders: Rooftop (4 images) and Food (5 images)
- Modules: Navigation, Pagination, Autoplay
- Responsive breakpoints for different screen sizes
- Custom styling with Tailwind classes

### Animations
- Hover scale effects (1.05x - 1.1x)
- Smooth transitions (0.3s - 0.7s duration)
- Backdrop blur for glassmorphism
- Image zoom on hover

### Responsive Design
- Mobile: Single column, smaller text
- Tablet (640px+): Two columns for sliders
- Desktop (1024px+): Three columns for sliders, full effects

## 🖼️ Images

All images are sourced from Unsplash:
- Hero image: Premium café interior
- Interior images: Barista and lounge
- Rooftop slider: 4 rooftop dining views
- Food slider: 5 signature dishes
- Events image: Live music atmosphere

To replace images, update the URLs in `src/App.jsx`:
```javascript
const heroImage = "your-image-url";
const interiorImages = { ... };
const rooftopSlider = [ ... ];
const foodSlider = [ ... ];
```

## 🚀 Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag and drop 'dist' folder to Netlify
```

### GitHub Pages
```bash
npm run build
# Push 'dist' folder to gh-pages branch
```

## 📝 Customization

### Change Colors
Edit Tailwind classes in `src/App.jsx`:
- Replace `amber-*` with your color
- Update gradient combinations
- Modify background colors

### Add/Remove Sections
- Each section is a separate `<section>` tag
- Copy/paste sections to reorder
- Remove unwanted sections

### Update Content
- Menu items: Edit the lists in Menu section
- Reviews: Update testimonials in Reviews section
- Features: Modify feature cards
- Hours/Location: Update info badges in Hero

## 🤝 Contributing

Feel free to fork this project and customize it for your own café or restaurant!

## 📄 License

© 2025 Time Headquarters • Ujjain

---

**Made with ❤️ using React + Vite + Tailwind CSS + Swiper.js**
