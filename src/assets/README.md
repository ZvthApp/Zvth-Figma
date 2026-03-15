# Assets Folder

This folder contains all static assets for the Zvth mobile app.

## 📁 Required Files

### Fonts (`/assets/fonts/`)

Download and place these font files here:

**Poppins Family:**
- Poppins-Regular.ttf
- Poppins-Medium.ttf
- Poppins-SemiBold.ttf
- Poppins-Bold.ttf

**Inter Family:**
- Inter-Regular.ttf
- Inter-Medium.ttf
- Inter-SemiBold.ttf
- Inter-Bold.ttf

**Download Links:**
- Poppins: https://fonts.google.com/specimen/Poppins
- Inter: https://fonts.google.com/specimen/Inter

### App Icons & Splash

**Required in this folder:**

1. **icon.png** (1024x1024px)
   - Main app icon
   - Square PNG with transparency
   - Used for iOS and Android

2. **splash.png** (1242x2436px)
   - Splash screen image
   - Portrait orientation
   - Recommended: Use brand colors (Electric Coral gradient)

3. **adaptive-icon.png** (1024x1024px)
   - Android adaptive icon
   - Foreground element only
   - Background set in app.json

4. **favicon.png** (48x48px)
   - Web favicon (if using web)
   - Small icon format

## 🎨 Design Specifications

### App Icon Guidelines

**Colors:** Use Zvth brand colors
- Electric Coral: #FF6B6B
- Neon Orange: #FF9F4A
- White: #FFFFFF

**Design Tips:**
- Keep it simple and recognizable
- Test at small sizes (16x16, 32x32)
- Ensure good contrast
- Avoid text (hard to read at small sizes)
- Use the "Zvth" logo or a stylized "Z"

### Splash Screen Guidelines

**Layout:**
- Centered logo/branding
- Gradient background (Electric Coral → Neon Orange)
- Minimal text
- Loading indicator optional

**Example Layout:**
```
┌─────────────────┐
│                 │
│                 │
│      Zvth       │ ← Large logo
│ Where Talents   │ ← Tagline
│    Connect      │
│                 │
│       ⚪⚪⚪      │ ← Loading dots (optional)
└─────────────────┘
```

## 🛠️ Creating Assets

### Option 1: Use Figma/Design Tool

1. Create artboards with exact dimensions
2. Export as PNG with transparent background
3. Place in this folder

### Option 2: Use Online Tools

- [Canva](https://www.canva.com/) - Free design tool
- [Figma](https://www.figma.com/) - Professional design
- [App Icon Generator](https://appicon.co/) - Generate all sizes

### Option 3: Temporary Placeholders

For development, you can use placeholder images:

```bash
# Create placeholder images with ImageMagick (if installed)
convert -size 1024x1024 xc:#FF6B6B icon.png
convert -size 1242x2436 gradient:#FF6B6B-#FF9F4A splash.png
```

Or use any solid color image temporarily.

## 📂 Folder Structure

```
assets/
├── fonts/                    ← Add .ttf font files here
│   ├── Poppins-Regular.ttf
│   ├── Poppins-Medium.ttf
│   ├── Poppins-SemiBold.ttf
│   ├── Poppins-Bold.ttf
│   ├── Inter-Regular.ttf
│   ├── Inter-Medium.ttf
│   ├── Inter-SemiBold.ttf
│   └── Inter-Bold.ttf
├── icon.png                  ← App icon
├── splash.png                ← Splash screen
├── adaptive-icon.png         ← Android adaptive icon
└── favicon.png               ← Web favicon
```

## ⚠️ Important Notes

1. **Case Sensitive:** File names must match exactly
2. **No Spaces:** Use hyphens or underscores
3. **PNG Format:** Use PNG for transparency support
4. **Correct Dimensions:** Match required sizes exactly
5. **Optimize:** Compress images for faster loading

## 🎯 Quick Setup Checklist

- [ ] Create `fonts/` subfolder
- [ ] Download Poppins fonts (4 files)
- [ ] Download Inter fonts (4 files)
- [ ] Create or download app icon (1024x1024)
- [ ] Create or download splash screen (1242x2436)
- [ ] Create or download adaptive icon (1024x1024)
- [ ] Create or download favicon (48x48)
- [ ] Verify all files are in correct locations
- [ ] Test app with `npm start`

## 📝 Additional Assets (Optional)

You can add more assets as needed:

```
assets/
├── images/           ← App images
│   ├── logo.png
│   ├── placeholder.png
│   └── ...
└── sounds/          ← Sound effects (optional)
    └── notification.mp3
```

Access in code:
```tsx
import { Image } from 'react-native';

<Image source={require('./assets/images/logo.png')} />
```

## 🔗 Resources

- [Expo Asset Documentation](https://docs.expo.dev/guides/assets/)
- [App Icon Best Practices](https://developer.apple.com/design/human-interface-guidelines/app-icons)
- [Google Fonts](https://fonts.google.com/)
- [Unsplash](https://unsplash.com/) - Free stock photos

---

**Need Help?** Check SETUP_INSTRUCTIONS.md for detailed guidance.
