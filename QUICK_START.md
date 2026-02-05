# Quick Start Guide - Smart Energy Monitor

## 🚀 Installation

```bash
# Clone or download the project
cd v0-project

# Install dependencies
npm install

# Start development server
npm run dev

# Open browser to http://localhost:3000
```

## 📖 Navigation

### Available Pages

| Page | URL | Features |
|------|-----|----------|
| 🏠 Dashboard | `/` | Real-time monitoring, device control |
| 📊 Analytics | `/analytics` | Energy trends, device breakdown |
| ⚙️ Automation | `/automation` | Scenes, schedules, rules |
| ⚙️ Settings | `/settings` | Preferences, notifications |
| 👤 Profile | `/profile` | User stats, achievements |

### How to Navigate
- **Desktop**: Click sidebar links
- **Mobile**: Tap bottom navigation bar
- **Mobile Menu**: Tap "Menu" button for all options

## 🎨 Design Features Overview

### Color Scheme
```
Primary Colors
├─ Blue:     #3b82f6 (Buttons, accents)
├─ Cyan:     #06b6d4 (Secondary accents)
└─ Slate:    #0f172a (Dark background)

Status Colors
├─ Green:    #10b981 (Online, active)
├─ Red:      #ef4444 (Offline, critical)
├─ Yellow:   #f59e0b (Warning)
└─ Orange:   #f97316 (Info)
```

### Visual Effects
- ✨ **Glassmorphic Cards**: Semi-transparent with blur
- 🌈 **Gradient Buttons**: Blue→Cyan smooth transitions
- 💫 **Smooth Animations**: Hover effects, transitions
- 🎯 **Curved Elements**: All cards have rounded corners
- 🔆 **Shadow Glows**: Layered shadows for depth

## 💡 Key Interactions

### Device Control
```
1. Find device card on Dashboard
2. Click "Turn On/Off" button
3. Device status updates in real-time
4. Power consumption shown in card
```

### View Analytics
```
1. Navigate to Analytics page
2. Select time range (24h/7d/30d)
3. View consumption trends
4. Check device breakdown
5. Download reports
```

### Create Automation
```
1. Go to Automation page
2. Toggle Quick Scenes (Sleep, Away, Movie)
3. Create new automation:
   - Set trigger time
   - Choose actions
   - Save & enable
```

### Manage Settings
```
1. Open Settings page
2. Choose tab (General/Notifications/Security)
3. Adjust preferences
4. Click "Save Changes"
```

## 🎯 Component Examples

### Stat Card
Shows key metric with icon, value, and trend.
```
┌─────────────────────┐
│ ⚡ Total Power      │
│ 2.4 kW            │
│ ↑ +12%            │
└─────────────────────┘
```

### Device Card
Controls individual devices.
```
┌─────────────────────┐
│ 💨 Ceiling Fan    │
│ 65 W              │
│ [Turn Off]        │
│ ● Online          │
└─────────────────────┘
```

### Energy Chart
Interactive consumption visualization.
```
  Power (W)
  1400 │     ╱╲
  1200 │    ╱  ╲
  1000 │   ╱    ╲
   800 │  ╱      ╲
   600 │_╱________╲
        └──────────────►
           Time (hours)
```

## 🎮 Interactive Elements

### Toggle Switches
```
[OFF]●───────           [────────●] ON
```
- Click to toggle between states
- Smooth 300ms transition
- Gradient color when active

### Gradient Buttons
```
┌────────────────────┐
│  Add Device →      │  Hover: Darker gradient
│                    │  Glow: Blue shadow
└────────────────────┘
```

### Hover Effects
- **Cards**: Lift up with shadow glow
- **Buttons**: Brighten gradient + enlarge shadow
- **Text**: Color shift to lighter shade
- **Icons**: Scale up slightly

## 📱 Responsive Behavior

### Mobile (< 768px)
- Stack all content vertically
- Full-width buttons
- Bottom navigation bar
- Tap-friendly (44px+ targets)

### Tablet (768px - 1024px)
- 2-column grid layouts
- Side drawer navigation
- Hybrid touch/mouse

### Desktop (> 1024px)
- 3-4 column grids
- Fixed sidebar
- Multi-panel views
- Keyboard shortcuts ready

## 🔧 Customization Tips

### Change Theme Color
Edit `app/globals.css`:
```css
--primary: 217 91% 60%  /* Blue */
--accent: 188 100% 50%  /* Cyan */
```
Change values in HSL format (Hue, Saturation, Lightness).

### Modify Animation Speed
Edit `tailwind.config.ts`:
```js
animation: {
  'float': 'float 3s ease-in-out infinite',  // Change 3s
  'glow': 'glow 2s ease-in-out infinite',    // Change 2s
}
```

### Add New Chart
Copy `EnergyChart.tsx` and modify:
1. Change chart type (BarChart, PieChart, etc.)
2. Update data structure
3. Customize colors
4. Import in page

### Create New Page
1. Create `app/yourpage/page.tsx`
2. Use layout from existing pages
3. Import Navigation component
4. Add to Navigation.tsx

## 📊 Data Structure

### Device Object
```typescript
{
  id: '1'
  name: 'Ceiling Fan'
  type: 'fan'
  power: 65          // watts
  status: 'on'       // 'on' | 'off'
  isOnline: true
  icon: Wind         // Lucide icon
}
```

### Chart Data
```typescript
{
  time: '12:00'
  power: 1200        // watts
  cost: 10.2         // ₹
}
```

## ✨ Advanced Features

### Chart Time Range
Dashboard energy chart supports:
- **24h**: Hourly breakdown
- **7d**: Daily trend
- **30d**: Weekly comparison

### Device Status Indicators
- 🟢 Online (Green dot)
- 🔴 Offline (Red dot)
- ⚡ Active (Gradient icon)
- ⭘ Inactive (Grey icon)

### Alert Categories
- ⚠️ **Yellow**: High usage warning
- 🔴 **Red**: Critical/offline
- 🔵 **Blue**: Information
- ✅ **Green**: Success

## 🎓 Learning Resources

### Files to Review
- `app/globals.css` - Design tokens & animations
- `components/StatCard.tsx` - Component pattern
- `components/DeviceCard.tsx` - Interaction pattern
- `tailwind.config.ts` - Animation setup

### Key Concepts
- **Tailwind CSS**: Utility-first styling
- **Next.js App Router**: File-based routing
- **React Hooks**: useState for interactivity
- **Recharts**: Chart rendering

## 🆘 Troubleshooting

### Page Not Loading?
```bash
npm install          # Make sure dependencies are installed
npm run dev         # Restart dev server
# Check http://localhost:3000 in browser
```

### Styling Issues?
- Clear browser cache (Ctrl+Shift+Delete)
- Rebuild with `npm run dev`
- Check Tailwind classes in HTML

### Animation Stuttering?
- Animations are CSS-based (performant)
- Check browser hardware acceleration
- Reduce motion in settings if needed

## 📚 File Locations

```
Quick Navigation:
Dashboard     → /app/page.tsx
Analytics     → /app/analytics/page.tsx
Automation    → /app/automation/page.tsx
Settings      → /app/settings/page.tsx
Profile       → /app/profile/page.tsx

Components    → /components/*.tsx
Styles        → /app/globals.css
Config        → tailwind.config.ts
```

## 🚀 Next Steps

1. **Explore**: Click through all pages
2. **Customize**: Change colors in globals.css
3. **Extend**: Add new components
4. **Deploy**: Use Vercel's deploy button
5. **Integrate**: Connect backend API

## 📞 Support

For help or questions:
- Check DESIGN.md for detailed styling
- Review README.md for overview
- Check PROJECT_SUMMARY.md for features
- Read component files for implementation

## 🎉 You're All Set!

Start monitoring your energy with a beautiful, modern interface. Enjoy smooth animations, interactive controls, and data-driven insights!

---

**Happy Energy Monitoring! ⚡**
