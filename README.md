# 🏋️ VitalForge — AI-Powered Fitness Platform

> The all-in-one fitness app that combines **MyFitnessPal** nutrition tracking, **Gymverse** workout programming, **Hevy** social features, and **WHOOP** recovery intelligence — with AI habit correlations no competitor offers.

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server (phone preview ready)
npm run dev

# Opens at http://localhost:5173
# Phone preview: use the Network URL shown in terminal
```

## 📱 Preview on Your Phone

1. Run `npm run dev`
2. Look for the **Network** URL in your terminal (e.g., `http://192.168.1.100:5173`)
3. Open that URL on your phone's browser
4. Add to Home Screen for full-screen app experience

## 🤖 Using with Claude Code

This project includes a `CLAUDE.md` file that gives Claude Code full context about:
- Project architecture and file structure
- Design system (colors, fonts, components)
- Competitive feature map with TODO items
- Production roadmap

### Example Claude Code prompts:
```
"Add a rest timer to the workout screen that auto-starts when a set is completed"
"Implement PR detection — when a user logs a weight higher than their previous best, show a celebration animation"
"Add barcode scanning to the nutrition screen using the device camera"
"Build a progress charts screen using Recharts showing weekly volume trends"
"Integrate the free-exercise-db GitHub images into the exercise library"
"Add drag-and-drop exercise reordering to the workout player"
"Build the AI Coach screen with real Claude API integration"
```

## 🗂 Project Structure

```
vitalforge-app/
├── CLAUDE.md                 # 🤖 Claude Code context file
├── index.html                # Entry HTML with font imports
├── package.json
├── tailwind.config.js        # Custom VF color palette
├── vite.config.js            # Vite + host config for phone preview
├── src/
│   ├── main.jsx              # React entry
│   ├── App.jsx               # Shell with nav + screen routing
│   ├── index.css             # Global styles + Tailwind + animations
│   ├── components/
│   │   ├── BottomNav.jsx     # Tab bar
│   │   └── ProgressRing.jsx  # SVG ring component
│   ├── screens/
│   │   ├── TodayScreen.jsx   # Home dashboard (MFP-inspired)
│   │   ├── WorkoutScreen.jsx # Workout player (Gymverse/Hevy)
│   │   ├── NutritionScreen.jsx # Nutrition tracker (MFP)
│   │   ├── HabitsScreen.jsx  # Habit AI + correlations (unique)
│   │   └── SocialScreen.jsx  # Community feed (Hevy/Strava)
│   ├── data/
│   │   └── exercises.js      # 25+ exercises + program templates
│   └── hooks/
│       └── useStore.js       # Zustand state management
└── docs/                     # Architecture docs (future)
```

## ✨ Feature Status

| Feature | Status | Inspired By |
|---------|--------|-------------|
| Calorie ring + macros | ✅ Built | MyFitnessPal |
| Meal diary | ✅ Built | MyFitnessPal |
| Food suggestions | ✅ Built | MyFitnessPal |
| Workout programs (3-7 day splits) | ✅ Built | Gymverse |
| Set-by-set logging | ✅ Built | Hevy / Strong |
| Exercise library | ✅ Built | Gymverse |
| Social feed | ✅ Built | Hevy / Strava |
| Challenges | ✅ Built | Strava |
| Leaderboard | ✅ Built | Strava |
| Habit tracking | ✅ Built | **VitalForge Original** |
| Cross-domain correlations | ✅ Built | **VitalForge Original** |
| AI Coach | ✅ Built | **VitalForge Original** |
| Wellness Score | ✅ Built | **VitalForge Original** |
| Meal Scan (photo AI) | 🔜 Next | MyFitnessPal |
| Voice Log | 🔜 Next | MyFitnessPal |
| PR celebrations | 🔜 Next | Hevy |
| Smart weight progression | 🔜 Next | Gymverse |
| Exercise video demos | 🔜 Next | Gymverse |
| Real-time form checking | 📋 Planned | **VitalForge Original** |
| Wearable integration | 📋 Planned | WHOOP |

## 🛠 Tech Stack

- **React 18** + **Vite** (fast builds, HMR)
- **Tailwind CSS** (dark theme, mobile-first)
- **Zustand** (lightweight state management)
- **Plus Jakarta Sans** / **DM Sans** / **JetBrains Mono** (typography)
- **Framer Motion** (animations — to be integrated)
- **Recharts** (charts — to be integrated)

## 📄 License

Proprietary — VitalForge © 2025-2026
