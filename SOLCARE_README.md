# 🌞 Solcare - Solar Panel Maintenance Platform

A stunning, conversion-focused promotional website for the Solcare mobile app, featuring immersive 3D experiences on desktop and optimized 2D animations on mobile.

## ✨ Features

### Desktop Experience
- **3D Scroll-Driven Journey**: Immersive react-three-fiber experience with continuous scroll animations
- **Dynamic Solar Panel**: 3D model that transitions from dirty to clean as you scroll
- **Cinematic Lighting**: Animated sun effects with bloom post-processing
- **Scroll-Triggered Scenes**: Five distinct narrative scenes that unfold with scroll progress

### Mobile Experience
- **Lightweight & Fast**: Optimized 2D experience with Framer Motion
- **Touch-Optimized**: Smooth animations designed for mobile interactions
- **Interactive Components**: Accordion features, before/after sliders, testimonial carousels
- **App-First Design**: Matches Solcare mobile app UI exactly

### Shared Components
- **Header**: Teal/emerald gradient with search (mobile), navigation links (desktop)
- **Bottom Navigation Bar**: 5-tab mobile navigation (Home, Services, Cart, Bookings, More)
- **Footer**: Deep blue footer matching app design with consultation CTAs
- **Floating Chatbot**: AI assistant mascot with conversion modal

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Modern browser with WebGL support (for 3D experience)

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Tech Stack

- **Framework**: Next.js 14 (App Router, SSR)
- **Styling**: Tailwind CSS
- **2D Animation**: Framer Motion
- **3D (Desktop)**: 
  - react-three-fiber
  - @react-three/drei
  - @react-three/postprocessing
  - Three.js
- **Icons**: lucide-react
- **Language**: TypeScript

## 📁 Project Structure

```
solcare-web/
├── app/
│   ├── layout.tsx          # Root layout with Header, Footer, Nav, Chatbot
│   ├── page.tsx            # Homepage with 3D/2D experiences
│   └── globals.css         # Global styles & utilities
├── components/
│   └── layout/
│       ├── Header.tsx           # Responsive header matching app UI
│       ├── BottomNavBar.tsx     # Mobile-only 5-tab navigation
│       ├── Footer.tsx           # Deep blue footer with CTAs
│       ├── FloatingChatbot.tsx  # AI assistant widget
│       └── index.ts             # Component exports
└── public/
    └── assets/              # Images, 3D models, logos (placeholders)
```

## 🎯 Key Pages & Sections

### Homepage (`/page.tsx`)

#### Desktop (≥768px) - 3D Experience
1. **Scene 1**: Hero - Full solar panel view with title
2. **Scene 2**: Problem - Zoom into dirty panel surface
3. **Scene 3**: Solution - Panel becomes clean with sun effect
4. **Scene 4**: Features - Show app capabilities
5. **Scene 5**: Transition - Fade to black before footer

#### Mobile (<768px) - 2D Experience
1. **Hero**: Gradient background with value proposition
2. **Problem**: Before/after slider showing dirty vs clean
3. **Solution**: Vertical stepper (3 steps)
4. **Features**: Expandable accordion
5. **Credibility**: Autosys Synergy branding + testimonials
6. **Final CTA**: Download prompt with QR code

## 🎨 Design System

### Colors
- **Primary**: Teal to Emerald gradient (`from-teal-500 to-emerald-500`)
- **Secondary**: Deep Blue (`#1e3a8a`)
- **Accent**: Blue 600 (`#2563eb`)
- **Supporting**: Orange for urgent CTAs
- **Backgrounds**: White, Deep Blue, Gradients

### Typography
- **Headings**: Bold, large (3xl-7xl)
- **Body**: Regular, readable (base-lg)
- **CTAs**: Semibold, prominent

### Spacing
- Consistent padding/margin system
- Mobile: 4-6 spacing units
- Desktop: 8-12 spacing units

## 🔧 Customization

### Replace Placeholders

1. **3D Solar Panel Model**
   - Add GLB file to `/public/models/solar-panel.glb`
   - Uncomment `useGLTF` in `page.tsx`

2. **Solcare Logo**
   - Replace logo placeholders in `Header.tsx` and `Footer.tsx`
   - Add logo file to `/public/assets/logo.png`

3. **AI Chatbot Mascot**
   - Add mascot image to `/public/assets/chatbot-mascot.png`
   - Update `FloatingChatbot.tsx`

4. **Images**
   - Clean panel: `/public/assets/clean-panel.jpg`
   - Before/after: `/public/assets/dirty-panel.jpg`, `/public/assets/clean-panel.jpg`
   - Autosys logo: `/public/assets/autosys-logo.png`

### Configure Google Play Link

Update all Google Play store links:
```tsx
// In all components, replace:
href="https://play.google.com/store"
// With your actual Play Store URL:
href="https://play.google.com/store/apps/details?id=com.solcare.app"
```

## 📱 Responsive Breakpoints

- **Mobile**: `< 768px` (max-md:)
- **Desktop**: `≥ 768px` (md:)
- **Large Desktop**: `≥ 1024px` (lg:)

## ⚡ Performance Optimizations

- Conditional rendering (3D only on desktop)
- Lazy loading with React Suspense
- Optimized animations with Framer Motion
- Image optimization with Next.js Image
- CSS-in-JS avoided for better performance

## 🧪 Testing

```bash
# Run linter
npm run lint

# Build for production
npm run build

# Test production build
npm start
```

## 📈 Conversion Optimization

### CTA Placement
- Hero section (above fold)
- End of each major section
- Floating chatbot (always visible)
- Footer (final conversion point)

### Modals
- Cart modal → App download
- Bookings modal → App download
- Chatbot modal → App download

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms
The app works on any platform supporting Next.js 14+:
- Netlify
- AWS Amplify
- Railway
- Render

## 📝 TODO

- [ ] Add actual 3D solar panel GLB model
- [ ] Replace all logo placeholders
- [ ] Add real product images
- [ ] Integrate analytics (Google Analytics, Mixpanel)
- [ ] Add SEO metadata per page
- [ ] Implement actual QR code generation
- [ ] Add loading states and error boundaries
- [ ] Create additional pages (Services, About, Blog, etc.)
- [ ] Implement contact form backend
- [ ] Add animation performance monitoring

## 🤝 Contributing

This is a promotional website for Solcare by Autosys Synergy Pvt Ltd.

## 📄 License

Proprietary - All rights reserved by Autosys Synergy Pvt Ltd.

---

**Built with ❤️ for solar panel owners everywhere** ☀️
