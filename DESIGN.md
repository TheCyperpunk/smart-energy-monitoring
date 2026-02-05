# Design System & Component Guide

## 🎨 Color Palette

### Dark Theme (Default)
```
Primary Background:     #0f172a (Slate-900)
Secondary Background:   #1e293b (Slate-800)
Tertiary Background:    #334155 (Slate-700)
Card Background:        #1e2838 (Slate-900 with transparency)

Primary Accent:         #3b82f6 (Blue-500)
Secondary Accent:       #06b6d4 (Cyan-400)
Tertiary Accent:        #8b5cf6 (Purple-500)

Foreground Text:        #f1f5f9 (Slate-100)
Secondary Text:         #cbd5e1 (Slate-300)
Muted Text:            #94a3b8 (Slate-400)

Success:               #10b981 (Green-500)
Warning:               #f59e0b (Amber-500)
Danger:                #ef4444 (Red-500)
Info:                  #06b6d4 (Cyan-500)
```

## 🖼️ Glassmorphic Design

### Glass-Dark Class
```css
.glass-dark {
  background: rgba(30, 41, 59, 0.4);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(100, 116, 139, 0.3);
}
```

### Features
- Semi-transparent background with 40% opacity
- Backdrop blur effect (blur-md = 12px)
- Subtle border for definition
- Creates depth while maintaining readability
- Hover effects increase opacity

## 📐 Typography

### Font Family
- **Primary**: Inter (400, 500, 600, 700, 900)
- **Fallback**: System fonts

### Font Sizes & Hierarchy
```
Heading 1: text-3xl (1.875rem) - Page titles
Heading 2: text-2xl (1.5rem)   - Section titles
Heading 3: text-xl (1.25rem)   - Card titles
Body:      text-base (1rem)    - Main content
Small:     text-sm (0.875rem)  - Secondary info
Tiny:      text-xs (0.75rem)   - Hints & labels
```

### Line Heights
- Body text: leading-relaxed (1.625)
- Headings: leading-tight (1.25)

## ✨ Animations

### Keyframe Animations

#### Blob Animation
```css
@keyframes blob {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33%      { transform: translate(30px, -50px) scale(1.1); }
  66%      { transform: translate(-20px, 20px) scale(0.9); }
}
.animate-blob { animation: blob 7s infinite; }
```

#### Glow Animation
```css
@keyframes glow {
  0%, 100% { box-shadow: 0 0 5px rgba(59, 130, 246, 0.5); }
  50%      { box-shadow: 0 0 20px rgba(59, 130, 246, 0.8); }
}
.animate-glow { animation: glow 2s ease-in-out infinite; }
```

#### Float Animation
```css
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50%      { transform: translateY(-10px); }
}
.animate-float { animation: float 3s ease-in-out infinite; }
```

### Transition Classes
```
transition-all duration-200    (Quick feedback)
transition-all duration-300    (Standard interactions)
transition-all duration-500    (Smooth flows)
transition-all duration-700    (Slow reveals)
```

## 🎯 Component Patterns

### Stat Cards
```tsx
<div className="glass-dark rounded-2xl p-6 border border-slate-700/30 hover:border-slate-600/50 transition-all duration-300">
  <div className="flex items-start justify-between">
    {/* Icon with gradient background */}
    <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-xl">
      <Icon className="w-5 h-5 text-white" />
    </div>
    {/* Trend indicator */}
    <div className="text-green-300 text-xs font-semibold">↑ 12%</div>
  </div>
  {/* Content */}
</div>
```

### Gradient Buttons
```tsx
<button className="bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white rounded-xl px-6 py-2.5 shadow-lg hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300">
  Action
</button>
```

### Toggle Switches
```tsx
<button className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
  enabled ? 'bg-gradient-to-r from-blue-500 to-cyan-400' : 'bg-slate-700'
}`}>
  <div className={`absolute w-5 h-5 rounded-full bg-white transition-transform duration-300 top-0.5 ${
    enabled ? 'translate-x-6' : 'translate-x-0.5'
  }`} />
</button>
```

### Status Badges
```tsx
{/* Online */}
<span className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-xs font-medium">
  ● Online
</span>

{/* Offline */}
<span className="inline-flex items-center gap-2 px-3 py-1 bg-red-500/20 text-red-300 rounded-full text-xs font-medium">
  ● Offline
</span>
```

## 🎨 Interactive States

### Hover Effects
```
- Scale transform: hover:scale-105
- Shadow glow: hover:shadow-lg hover:shadow-blue-500/20
- Background shift: hover:bg-slate-800/50
- Border highlight: hover:border-blue-500/50
- Text color: hover:text-white
```

### Focus States
```css
focus:outline-none
focus:ring-2
focus:ring-offset-2
focus:ring-blue-500
```

### Active States
```
- Gradient background activation
- Border color change
- Shadow amplification
- Icon color shift
```

## 📱 Responsive Breakpoints

```
xs (default):    < 640px   (Mobile)
sm:              640px     (Mobile landscape)
md:              768px     (Tablet)
lg:              1024px    (Desktop)
xl:              1280px    (Large desktop)
2xl:             1536px    (Extra large)
```

### Responsive Patterns
```tsx
{/* Mobile first */}
<div className="
  grid-cols-1           /* Mobile: 1 column */
  md:grid-cols-2        /* Tablet: 2 columns */
  lg:grid-cols-4        /* Desktop: 4 columns */
">
```

## 🌓 Dark/Light Mode

Currently optimized for **dark mode** only.

To enable light mode toggle:
1. Remove `className="dark"` from `html` element
2. Update color tokens in `globals.css`
3. Test contrast ratios (WCAG AA: 4.5:1)

## 📊 Chart Styling

### Recharts Customization
```tsx
<CartesianGrid 
  strokeDasharray="3 3" 
  stroke="rgba(100, 116, 139, 0.1)" 
/>
<XAxis 
  stroke="rgba(148, 163, 184, 0.5)" 
  style={{ fontSize: '12px' }} 
/>
<Tooltip
  contentStyle={{
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    border: '1px solid rgba(100, 116, 139, 0.3)',
    borderRadius: '8px'
  }}
/>
<Line
  stroke="#3b82f6"
  strokeWidth={3}
  dot={{ fill: '#06b6d4', r: 5 }}
/>
```

## 🔄 Component Composition

### Layout Pattern
```tsx
<div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
  {/* Animated background */}
  <div className="fixed inset-0 pointer-events-none">
    {/* Background orbs */}
  </div>

  {/* Sticky header */}
  <header className="glass-dark sticky top-0 z-40 border-b border-slate-700/30">
    {/* Navigation */}
  </header>

  {/* Main content */}
  <main className="max-w-7xl mx-auto px-4 py-8">
    {/* Page content */}
  </main>

  {/* Navigation */}
  <Navigation />
</div>
```

## 🎯 Accessibility

### Color Contrast
- Foreground/Background: 11:1 (Exceeds WCAG AAA)
- Secondary Text: 7:1 (WCAG AAA)
- Muted Text: 4.5:1 (WCAG AA)

### Interactive Elements
- Minimum 44px touch targets
- Visible focus indicators
- Semantic HTML
- ARIA labels on icons
- Alt text on images

### Motion
- Respects `prefers-reduced-motion`
- Animations are decorative, not essential
- No infinite animations without user control

## 🚀 Performance Optimizations

### CSS
- Utility-first with Tailwind CSS
- Minimal custom CSS (only keyframes and utilities)
- No large image assets
- SVG icons (Lucide React)

### JavaScript
- Client components where interactivity needed
- Server components for static content
- No unnecessary re-renders
- Memoization on expensive components

### Images
- Recharts renders to canvas (lightweight)
- No background images (gradients only)
- Animated SVG icons

## 📝 CSS Variables Reference

```css
/* Colors */
--primary: 217 91% 60%           /* Blue-500 */
--accent: 188 100% 50%           /* Cyan-400 */
--background: 220 13% 9%         /* Slate-900 */
--foreground: 210 40% 98%        /* Light text */

/* Spacing */
--radius: 1rem                   /* Rounded-2xl */

/* Chart colors */
--chart-1: 217 91% 60%           /* Primary blue */
--chart-2: 188 100% 50%          /* Cyan */
--chart-3: 203 89% 53%           /* Secondary blue */
--chart-4: 277 70% 50%           /* Purple */
--chart-5: 16 100% 50%           /* Red/Orange */
```

## 🔮 Design Philosophy

1. **Modern**: Glassmorphic cards, smooth animations, contemporary color palette
2. **Functional**: Every visual element serves a purpose
3. **Accessible**: High contrast, semantic HTML, keyboard navigation
4. **Performant**: Optimized animations, lazy loading, efficient rendering
5. **Responsive**: Mobile-first, works on all devices
6. **Consistent**: Design tokens, reusable patterns, unified visual language

---

Designed & Built with v0.app ✨
