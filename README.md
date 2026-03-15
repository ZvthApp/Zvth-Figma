# Zvth - Talent-Based Social Platform

A vibrant mobile social app built with React Native and Expo, where users connect, showcase their skills, and participate in scheduled events.

## ✨ Quick Links

**🚀 Just want to get started?** → Read [QUICK_START.md](./QUICK_START.md)  
**📚 Need detailed setup?** → Read [SETUP_INSTRUCTIONS.md](./SETUP_INSTRUCTIONS.md)  
**🗺️ Looking for something?** → Read [INDEX.md](./INDEX.md)  
**📊 Track your progress?** → See [PROGRESS_CHECKLIST.md](./PROGRESS_CHECKLIST.md)

## 🎯 Project Status

This is a **React Native/Expo project** converted from a web application. 

**✅ Completed (Ready to Use):**
- Splash screen with animations
- OTP-based login system
- 2-step onboarding flow
- Bottom navigation
- Toast notifications
- Complete project structure

**🔄 In Progress (Placeholders):**
- Home feed & posts
- Short films (video)
- Music player (audio)
- Profile screens
- Event features

**Progress: ~30% Complete**

## 🎨 Design Features

- **Brand Colors**: Electric Coral, Neon Orange, Peach Glow, Soft Lavender, Sky Blue
- **Typography**: Poppins & Inter fonts
- **UI Style**: Flat, modern design with gradients and glassmorphism effects
- **Target Audience**: Gen Z-friendly, creative, alive, and youthful

## 📱 Features

- **Authentication**: OTP-based login system
- **Onboarding**: 2-step flow (interest selection & role selection)
- **Home Feed**: Talent showcase with event stories
- **Short Films**: Video content discovery
- **Music Player**: Continuous playback with playlist
- **Profile**: User profile with Zvth/Poke system
- **Events**: Fixed scheduled events every hour
- **Coins & Rewards**: Integrated coin system

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (installed globally): `npm install -g expo-cli`
- iOS Simulator (macOS) or Android Studio (for Android emulator)
- Expo Go app on your physical device (optional)

### Installation

1. **Clone or navigate to the project directory**

```bash
cd zvth-app
```

2. **Install dependencies**

```bash
npm install
```

or

```bash
yarn install
```

3. **Add fonts to the assets folder**

Create an `assets/fonts` folder and add the following font files:
- Poppins-Regular.ttf
- Poppins-Medium.ttf
- Poppins-SemiBold.ttf
- Poppins-Bold.ttf
- Inter-Regular.ttf
- Inter-Medium.ttf
- Inter-SemiBold.ttf
- Inter-Bold.ttf

You can download these fonts from:
- Poppins: https://fonts.google.com/specimen/Poppins
- Inter: https://fonts.google.com/specimen/Inter

4. **Add app icons and splash screen**

Create these placeholder images in the `assets` folder:
- `icon.png` (1024x1024) - App icon
- `splash.png` (1242x2436) - Splash screen
- `adaptive-icon.png` (1024x1024) - Android adaptive icon
- `favicon.png` (48x48) - Web favicon

### Running the App

#### Start the development server:

```bash
npm start
```

or

```bash
expo start
```

#### Run on iOS Simulator (macOS only):

```bash
npm run ios
```

#### Run on Android Emulator:

```bash
npm run android
```

#### Run on Physical Device:

1. Install the Expo Go app from App Store or Google Play
2. Scan the QR code shown in the terminal or browser

## 📁 Project Structure

```
zvth-app/
├── assets/                 # Images, fonts, and static assets
│   ├── fonts/             # Poppins & Inter font files
│   ├── icon.png
│   ├── splash.png
│   └── adaptive-icon.png
├── src/
│   ├── components/        # Reusable components
│   │   ├── BottomNavigation.tsx
│   │   ├── Toast.tsx
│   │   └── ...
│   ├── screens/          # Screen components
│   │   ├── SplashScreen.tsx
│   │   ├── LoginScreenOTP.tsx
│   │   ├── OnboardingInterests.tsx
│   │   ├── OnboardingRole.tsx
│   │   ├── HomeFeed.tsx
│   │   ├── ShortFilms.tsx
│   │   ├── MusicPlayer.tsx
│   │   └── ProfileScreen.tsx
│   └── constants/        # Colors, fonts, and constants
│       ├── colors.ts
│       ├── fonts.ts
│       └── index.ts
├── App.native.tsx        # Main app component (React Native)
├── App.tsx              # Web version (if needed)
├── app.json             # Expo configuration
├── babel.config.js      # Babel configuration
├── metro.config.js      # Metro bundler configuration
├── tsconfig.json        # TypeScript configuration
├── package.json         # Dependencies
└── index.js            # Entry point

```

## 🔧 Development Notes

### Converting from Web to React Native

The original web version used:
- Tailwind CSS → Convert to StyleSheet
- HTML elements → React Native components
- DOM events → React Native gestures

Key conversions:
- `<div>` → `<View>`
- `<span>`, `<p>` → `<Text>`
- `<img>` → `<Image>`
- `<button>` → `<TouchableOpacity>` or `<Pressable>`
- CSS classes → StyleSheet objects

### Styling

- Use `StyleSheet.create()` for performance
- Flexbox is the default layout
- No CSS classes - use inline styles or StyleSheet objects
- Use `COLORS` and `FONTS` constants from `src/constants`

### Navigation

Currently using conditional rendering. For more complex navigation, consider:
- `@react-navigation/native-stack` for stack navigation
- `@react-navigation/bottom-tabs` for tab navigation

### State Management

Currently using React hooks. For larger apps, consider:
- Redux Toolkit
- Zustand
- React Query

## 📦 Key Dependencies

- **expo**: ~51.0.0 - Development platform
- **react-native**: 0.74.1 - Mobile framework
- **react-native-reanimated**: Animation library
- **react-native-gesture-handler**: Gesture handling
- **react-native-safe-area-context**: Safe area support
- **expo-linear-gradient**: Gradient backgrounds
- **expo-blur**: Blur effects
- **expo-av**: Audio/video playback

## 🎯 Next Steps

1. **Implement all screen components** in `src/screens/`
2. **Create reusable UI components** in `src/components/`
3. **Add navigation** using React Navigation
4. **Implement data persistence** with AsyncStorage or SQLite
5. **Add backend integration** (Firebase, Supabase, or custom API)
6. **Implement push notifications** with Expo Notifications
7. **Add analytics** and crash reporting
8. **Optimize performance** and bundle size
9. **Test on multiple devices**
10. **Prepare for app store submission**

## 🐛 Troubleshooting

### Fonts not loading
- Ensure font files are in `assets/fonts/` folder
- Check font file names match exactly in App.native.tsx
- Clear cache: `expo start -c`

### Metro bundler issues
```bash
npx expo start -c
```

### Dependency issues
```bash
rm -rf node_modules
npm install
```

## 📝 License

Private - All rights reserved

## 👥 Contact

For questions or support, contact the development team.