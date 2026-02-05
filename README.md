# Smart Energy Monitoring System

A modern, real-time energy monitoring web application built with Next.js, React, Tailwind CSS, and Recharts. Features glassmorphic design with dark blue and grey theme, smooth animations, and interactive controls.

## 🎨 Design Features

### Visual Design
- **Dark Theme**: Deep blue and grey color palette (Slate-900 base with blue accents)
- **Glassmorphic Cards**: Semi-transparent cards with backdrop blur effect
- **Gradient Elements**: Smooth blue-to-cyan gradients on buttons and icons
- **Smooth Animations**: 
  - Animated background orbs with blob animation
  - Hover effects with scale transforms
  - Smooth transitions on all interactive elements
  - Floating animations for engagement
- **Curved Elements**: All cards use rounded-2xl (1rem) radius for modern look
- **Shadow Effects**: Layered shadows for depth and visual hierarchy
- **Responsive Design**: Mobile-first approach with breakpoints for tablet and desktop

### Color Palette
- **Primary**: Blue-500 (#3b82f6) and Cyan-400 (#06b6d4)
- **Background**: Slate-900 (#0f172a)
- **Cards**: Slate-800 with semi-transparent backdrop blur
- **Accents**: Purple, Orange, Green for status indicators
- **Text**: Slate-100 (#f1f5f9) for contrast

## 📱 Pages

### 1. Dashboard (`/`)
- Real-time energy consumption overview
- 4 stat cards showing:
  - Total Power (kW)
  - Energy Today (kWh)
  - Cost Today (₹)
  - Active Devices count
- Energy consumption line chart with 24h/7d/30d view
- Device distribution pie chart
- Connected devices grid with individual toggle controls
- Recent alerts section with color-coded priorities

### 2. Analytics (`/analytics`)
- Monthly consumption and cost trends
- Device energy breakdown
- 6-month trend visualization
- Device cost comparison table
- KPI cards showing peak usage, averages, and totals
- Export functionality

### 3. Automation (`/automation`)
- Quick scene creation (Sleep Mode, Away Mode, Movie Time)
- One-tap scene activation
- Automation management with enable/disable toggles
- Trigger and action configuration
- Create new automation interface

### 4. Settings (`/settings`)
- General settings (home name, electricity rate, monthly budget)
- Notification preferences
- Quiet hours configuration
- High usage alerts toggle
- Low usage tips toggle

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 16+ (App Router)
- **Styling**: Tailwind CSS with custom design tokens
- **Charts**: Recharts for interactive visualizations
- **Icons**: Lucide React
- **UI Components**: Custom built + shadcn/ui

### Animations & Effects
- **CSS Animations**: Custom blob, float, glow, shimmer keyframes
- **Tailwind Utilities**: Transform, transition, opacity utilities
- **Backdrop Blur**: Glassmorphic effect (backdrop-blur-md)

## 🎯 Key Features

### Real-time Monitoring
- Live power consumption display
- Device status indicators (online/offline)
- Power usage progress bars
- Hourly consumption tracking

### Device Management
- Toggle devices on/off with gradient buttons
- View individual device power consumption
- Online/offline status with visual indicators
- Device type categorization
- Quick access from dashboard

### Energy Analytics
- Multiple time-range views
- Consumption trends
- Cost analysis
- Device contribution breakdown
- Monthly comparisons

### Smart Automation
- Pre-built scenes for common scenarios
- Custom automation creation
- Time-based and manual triggers
- Visual status indicators

### Responsive Navigation
- Fixed sidebar for desktop (md+)
- Bottom navigation bar for mobile
- Smooth transitions between views
- Visual active state indicators

## 🎨 Design System

### Semantic Design Tokens (CSS Variables)
```css
--background: 220 13% 9% (Dark blue background)
--foreground: 210 40% 98% (Light text)
--primary: 217 91% 60% (Blue accent)
--accent: 188 100% 50% (Cyan highlight)
--border: 217 32% 24% (Subtle borders)
```

### Component Styling Patterns
- **Glass-dark**: `bg-slate-900/40 backdrop-blur-md border border-slate-700/30`
- **Gradient Buttons**: `bg-gradient-to-r from-blue-500 to-cyan-400`
- **Hover Effects**: Scale, shadow glow, background transitions
- **Rounded Corners**: `rounded-2xl` (1rem) for all cards

### Animation Classes
- `.animate-blob` - Floating blob animation
- `.animate-glow` - Pulsing glow effect
- `.animate-float` - Gentle floating motion

## 📊 Data Structure

### Device Object
```typescript
{
  id: string
  name: string
  type: 'fan' | 'ac' | 'light' | 'tv'
  power: number (watts)
  status: 'on' | 'off'
  isOnline: boolean
  icon: LucideIcon
}
```

### Chart Data
```typescript
{
  time: string
  power: number (watts)
  cost: number (₹)
}
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## 📦 Component Structure

```
components/
├── StatCard.tsx         # Stat cards with trend indicators
├── DeviceCard.tsx       # Individual device control cards
├── EnergyChart.tsx      # Time-range switchable consumption chart
└── Navigation.tsx       # Mobile bottom nav + desktop sidebar

app/
├── page.tsx            # Dashboard
├── analytics/
│   └── page.tsx       # Analytics dashboard
├── automation/
│   └── page.tsx       # Automation & scenes
└── settings/
    └── page.tsx       # User settings
```

## 🎓 Customization

### Change Color Scheme
Edit `app/globals.css` CSS variables in `:root` and `.dark` selectors:
```css
--primary: 217 91% 60% /* Blue */
--accent: 188 100% 50% /* Cyan */
```

### Modify Chart Colors
Update `components/EnergyChart.tsx` or individual chart components:
```javascript
<Line stroke="#3b82f6" strokeWidth={3} />
```

### Add New Pages
1. Create directory under `app/` (e.g., `app/devices/`)
2. Create `page.tsx` 
3. Import Navigation component
4. Update Navigation.tsx links

## 📈 Future Enhancements

- Real-time WebSocket data updates
- Backend API integration
- User authentication
- Database persistence
- Advanced ML predictions
- Mobile app version
- Voice control integration
- Community features

## 📄 License

Created with v0.app - Vercel's AI-powered assistant

---

Built with ❤️ for smarter energy management
