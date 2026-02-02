# 🎨 Solcare Assets Guide

This document lists all placeholder assets that need to be replaced with actual Solcare brand assets.

## 📋 Required Assets Checklist

### Logos & Branding

#### 1. Solcare Logo
- **Files Needed**:
  - `public/assets/solcare-logo.png` (512x512px, transparent PNG)
  - `public/assets/solcare-logo.svg` (vector, preferred)
  - `public/assets/solcare-icon.png` (192x192px, circular)
  
- **Used In**:
  - Header component (top left)
  - Footer component
  - Browser favicon
  - Open Graph images

- **Current Placeholder**: Gradient circle with "SC" text

#### 2. Autosys Synergy Logo
- **Files Needed**:
  - `public/assets/autosys-logo.png` (300x100px)
  - `public/assets/autosys-logo-white.png` (for dark backgrounds)

- **Used In**:
  - Footer (parent company section)
  - Mobile experience credibility section

- **Current Placeholder**: Blue gradient box with "AUTOSYS" text

---

### 3D Models (Desktop Experience Only)

#### 3. Solar Panel 3D Model
- **File Needed**:
  - `public/models/solar-panel.glb` (optimized, <5MB)
  
- **Specifications**:
  - Format: GLB (GLTF binary)
  - Polygons: <50,000 triangles
  - Textures: 2K resolution max
  - Include two material variants:
    1. Dirty panel (brown/dusty texture)
    2. Clean panel (reflective blue/dark blue)

- **Used In**:
  - Desktop homepage 3D experience
  - Main scrolling animation

- **Current Placeholder**: Procedural geometry (boxes representing solar cells)

- **Code Location**: 
  ```tsx
  // In app/page.tsx, line ~45
  // Uncomment this line:
  const { scene } = useGLTF('/models/solar-panel.glb');
  ```

---

### Images

#### 4. Hero Images
- **Files Needed**:
  - `public/assets/hero-clean-panel.jpg` (1920x1080px)
  - `public/assets/hero-background.mp4` (optional video, <10MB)

- **Used In**:
  - Mobile hero section background
  - Desktop video background (if video provided)

- **Current Placeholder**: CSS gradient backgrounds

#### 5. Before/After Images
- **Files Needed**:
  - `public/assets/panel-before-dirty.jpg` (800x600px)
  - `public/assets/panel-after-clean.jpg` (800x600px)

- **Used In**:
  - Mobile experience "Problem" section
  - Before/after slider component

- **Current Placeholder**: Gradient boxes (amber for dirty, blue for clean)

#### 6. App Screenshots
- **Files Needed**:
  - `public/assets/app-screen-services.png` (1080x1920px, phone mockup)
  - `public/assets/app-screen-booking.png` (1080x1920px, phone mockup)
  - `public/assets/app-screen-confirmed.png` (1080x1920px, phone mockup)

- **Used In**:
  - Desktop "Solution" section (inside phone mockup)
  - Feature showcase sections

- **Current Placeholder**: Not implemented (would need to add image tags)

---

### Icons & Mascots

#### 7. AI Chatbot Mascot
- **Files Needed**:
  - `public/assets/chatbot-mascot.png` (512x512px, transparent PNG)
  - `public/assets/chatbot-mascot.svg` (vector, preferred)
  - Optional: `chatbot-mascot-animated.gif` (for modal)

- **Specifications**:
  - Should be cute, friendly robot character
  - Matches the mascot shown in app screenshots
  - Transparent background
  - Works on both light and dark backgrounds

- **Used In**:
  - FloatingChatbot component (bottom right)
  - Chatbot modal popup
  - Features section

- **Current Placeholder**: MessageCircle icon from lucide-react

#### 8. Service Icons
- **Files Needed** (all 128x128px, PNG or SVG):
  - `public/assets/icons/cleaning-icon.svg`
  - `public/assets/icons/maintenance-icon.svg`
  - `public/assets/icons/repair-icon.svg`
  - `public/assets/icons/installation-icon.svg`

- **Used In**:
  - Services section
  - Feature cards

- **Current Placeholder**: lucide-react icons (Sparkles, Clock, Shield, etc.)

---

### Marketing Assets

#### 9. Google Play Badge
- **Files Needed**:
  - `public/assets/google-play-badge.png` (from Google's official assets)
  - Download from: https://play.google.com/intl/en_us/badges/

- **Used In**:
  - All CTA sections
  - Hero sections
  - Footer
  - Modal popups

- **Current Placeholder**: Text button with Download icon

#### 10. QR Code
- **Files Needed**:
  - `public/assets/qr-code-playstore.png` (512x512px)
  
- **Specifications**:
  - Links to actual Google Play Store URL
  - High contrast (black on white)
  - Include Solcare logo in center (optional)

- **Used In**:
  - Mobile final CTA section
  - Desktop final CTA section

- **Current Placeholder**: White box with "QR Code" text

---

## 🎨 Color Palette Reference

Use these exact colors from the Solcare app:

```css
/* Primary Colors */
--primary-teal: #14b8a6;      /* teal-500 */
--primary-emerald: #10b981;   /* emerald-500 */
--primary-blue: #1e3a8a;      /* Deep blue */

/* Secondary Colors */
--secondary-blue: #2563eb;    /* blue-600 */
--secondary-orange: #f97316;  /* orange-500 */

/* Neutral Colors */
--white: #ffffff;
--gray-50: #f9fafb;
--gray-100: #f3f4f6;
--gray-900: #111827;

/* Gradients */
--gradient-primary: linear-gradient(to right, #14b8a6, #10b981);
--gradient-header: linear-gradient(to right, #14b8a6, #10b981);
--gradient-footer: #1e3a8a;
```

---

## 📐 Image Specifications

### General Guidelines
- **Format**: Use WebP for photos, PNG for graphics with transparency, SVG for logos
- **Compression**: Optimize all images (use tools like TinyPNG, Squoosh)
- **Responsive**: Provide 2x versions for retina displays
- **Alt Text**: All images must have descriptive alt text for accessibility

### Recommended Sizes

| Asset Type | Mobile | Desktop | Retina (2x) |
|------------|--------|---------|-------------|
| Hero Images | 800x600 | 1920x1080 | 3840x2160 |
| Thumbnails | 300x300 | 400x400 | 800x800 |
| Icons | 64x64 | 128x128 | 256x256 |
| Logos | 192x192 | 512x512 | 1024x1024 |

---

## 🔄 How to Replace Placeholders

### Step 1: Add Assets
1. Create folders: `public/assets/`, `public/models/`, `public/assets/icons/`
2. Add all asset files with exact naming from this guide

### Step 2: Update Code

#### For Images:
```tsx
// Replace this:
<div className="bg-gradient-to-br from-blue-500 to-teal-500">
  <span>SC</span>
</div>

// With this:
<Image 
  src="/assets/solcare-logo.png"
  alt="Solcare Logo"
  width={128}
  height={128}
  priority
/>
```

#### For 3D Models:
```tsx
// In app/page.tsx, uncomment:
const { scene } = useGLTF('/models/solar-panel.glb');

// Then use it:
<primitive object={scene} />
```

### Step 3: Test
- Run `npm run dev`
- Check all pages and components
- Test on mobile and desktop viewports
- Verify loading performance

---

## 📱 App Screenshots Needed

From the Solcare mobile app, please provide screenshots of:

1. **Home Screen** - showing "Our Premium Services" section
2. **Services Listing** - showing service cards
3. **Booking Calendar** - date/time picker
4. **Booking Confirmed** - confirmation screen
5. **AI Chatbot** - chat interface with mascot
6. **Solcare Shorts** - video feed (if available)
7. **Rewards Screen** - points/rewards interface

---

## ✅ Asset Integration Priority

### High Priority (Required for Launch)
- [ ] Solcare Logo (SVG + PNG)
- [ ] Google Play Badge
- [ ] Hero image (clean solar panel)
- [ ] AI Chatbot Mascot

### Medium Priority (Important for Brand Consistency)
- [ ] Autosys Synergy Logo
- [ ] Before/After panel images
- [ ] App screenshots
- [ ] QR Code

### Low Priority (Nice to Have)
- [ ] 3D Solar Panel Model (fallback to current procedural geometry)
- [ ] Service icons (using lucide-react as fallback)
- [ ] Hero video background

---

## 📞 Questions?

If you need clarification on any asset specifications or have questions about implementation, please refer to:
- `SOLCARE_README.md` for general project documentation
- Design team for brand guidelines
- Development team for technical requirements

---

**Last Updated**: October 30, 2025
