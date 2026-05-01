# FitPulse 🏃‍♂️💨

**FitPulse** is a premium, personalized fitness ecosystem built to rival market leaders like Apple Health, Strava, and Nike Training Club. It combines cinematic UI aesthetics, native hardware integrations, and social community features into a single cohesive Web & Mobile app.

---

## 🏆 What Makes FitPulse Different? (The Competitive Advantage)
Most fitness apps force you to choose: *Strava* tracks workouts, *MyFitnessPal* tracks diet, *Calm* tracks mental health, and *Flo* tracks female health. **FitPulse combines all of them into one ultra-premium, AI-driven ecosystem.**

Here is what sets us apart from the rest of the market:
1. **Holistic AI Coaching**: We don't just show graphs. We feature a **Global AI Chatbot** you can message at any time, an **AI Food Analyzer** that scans your meals for macros, and an **AI Workout Generator** that builds custom routines based on your available equipment.
2. **Hormonal & Cycle Syncing**: For female users, FitPulse features a cinematic **Cycle Tracker**. It doesn't just track your period; it *dynamically alters your recommended workouts and diets* based on whether you are in your Follicular, Ovulation, Luteal, or Menstrual phase.
3. **Hyper-Personalized Wellness**: Users can select their exact Skin Type (Dry/Combo/Oily) and Body Focus (Flexibility/Recovery). The app instantly restructures its AM/PM Skincare checklists and daily health tips specifically for that user's biology.
4. **Cinematic "Bento Box" Aesthetics**: Instead of boring data tables, FitPulse uses *Apple Health-style widgets*, neon glassmorphism, and spring-physics animations to make logging health data feel like a high-end video game.
5. **Interactive Transformation Studio**: A built-in photo gallery featuring an interactive, draggable **Before & After Slider** using CSS clipping masks to let users physically reveal their body transformation.
6. **Gamified Global Leaderboard**: Our community tab isn't just a feed; it features a live ranking of top athletes competing for Gold, Silver, and Bronze crowns to maximize user retention and daily logins.

---

## ✨ Features & Capabilities

### 🍱 Premium "Bento Box" Dashboard
A sleek, Apple Health-style interactive grid layout that neatly organizes all your daily metrics into easily digestible widgets:
- **Action Items**: A personalized daily checklist to keep you on track.
- **Daily Rings**: Visual progress rings mapping out your task completion.
- **Hydration Tracker**: An interactive, fluid-animated water bottle that fills up as you log glasses of water.
- **Step Tracker**: A visual pedometer to track daily movement goals.

### 🌐 Social Community Feed
A Strava-style social ecosystem designed to keep users motivated.
- **Post Updates**: Share your daily workouts and achievements.
- **Kudos & Comments**: Give "Hearts" to friends' workouts with micro-animations and leave comments on their progress.

### ⌚ Hardware Integrations (Bluetooth)
- **Live Heart Rate Tracking**: Uses the native **Web Bluetooth API** to connect directly to physical Bluetooth-enabled Heart Rate monitors and smartwatches, pulling real-time BPM directly into the app dashboard.

### 👤 Premium User Profile
A rich, Nike Training Club-style user dashboard.
- **Lifetime Stats**: Tracks total logged workouts and average steps.
- **Achievement Shelf**: A horizontally scrolling showcase of unlocked, glowing badges (e.g., "7 Day Streak", "Goal Crusher").
- **Dynamic Progression**: Ranks users by fitness levels (Beginner, Intermediate, Advanced).

### 🔒 Secure Google Authentication
- **Firebase Integration**: Fully wired with Firebase Authentication for secure, one-click "Sign in with Google" access.
- Seamlessly pulls your real name and avatar to personalize your dashboard.

### 📱 Cross-Platform (Native Mobile Ready)
- Built on **React** and **Vite** for the web.
- Wrapped in **CapacitorJS**, allowing the exact same codebase to be compiled directly into a native Android `.apk` via Android Studio.

---

## 🛠️ Technology Stack
- **Frontend**: React.js, Vite
- **Styling & Animations**: Vanilla CSS (Glassmorphism, Neon Glows), Framer Motion (Spring Physics)
- **Icons**: Lucide-React
- **Authentication**: Firebase (Google Auth)
- **Hardware**: Web Bluetooth API
- **Mobile Runtime**: Capacitor

---

## 🚀 How to Run Locally

### 1. Web Version
```bash
# Install dependencies
npm install

# Start the local development server
npm run dev
```

### 2. Android Native Version
```bash
# Build the production web assets
npm run build

# Sync the assets to the Android folder
npx cap sync

# Open the project in Android Studio to build the APK
npx cap open android
```

### 3. Firebase Deployment
If you want to host the app live on the internet:
```bash
# Login to your Google account
firebase login

# Push the production build to Firebase Hosting
firebase deploy
```
