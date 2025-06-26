# FitnessGo 🏋️‍♂️

A comprehensive React Native fitness application designed to help users track their fitness journey, create personalized profiles, and access workout routines.

## 📱 Features

- **User Profile Creation**: Create personalized fitness profiles with gender, height, weight, and age
- **Interactive UI**: Modern and intuitive user interface with smooth navigation
- **Multiple Screens**: Comprehensive app flow with various screens for different functionalities
- **Workout Content**: Integrated GIFs and visual content for workout demonstrations
- **Cross-Platform**: Built with React Native for both iOS and Android compatibility

## 🛠️ Technology Stack

### Frontend
- **React Native** (v0.74.3) - Cross-platform mobile app development
- **Expo** (v51.0.21) - Development platform and runtime
- **React** (v18.2.0) - JavaScript library for building user interfaces

### Navigation
- **React Navigation** (v6.x) - Navigation library with multiple navigation types:
  - Native Stack Navigator
  - Bottom Tabs
  - Drawer Navigation
  - Material Bottom/Top Tabs

### UI Components & Styling
- **Expo Image** - Optimized image component
- **React Native Gesture Handler** - Gesture management
- **React Native Reanimated** - Animation library
- **React Native Screens** - Native screen optimization
- **Custom Fonts**: Iceberg, Inter, Montserrat, Open Sans

### Media & Assets
- **React Native Video** - Video playback support
- **React Native GIF** - GIF support for workout demonstrations
- **Custom Assets**: Icons, images, and animated GIFs

### Development Tools
- **Metro** - JavaScript bundler
- **Babel** - JavaScript compiler
- **Expo Font** - Font loading utilities

## 📁 Project Structure

```
Fitness_Go/
├── App.js                 # Main application entry point
├── package.json          # Dependencies and scripts
├── app.json             # Expo configuration
├── babel.config.js      # Babel configuration
├── metro.config.js      # Metro bundler configuration
├── GlobalStyles.js      # Global styles and theme
├── assets/              # Images, icons, fonts, and media
│   ├── fonts/          # Custom font files
│   └── *.png           # App icons and images
├── GIFS/               # Workout demonstration GIFs
├── screens/            # All application screens
│   ├── AndroidLarge*.js    # Main app screens
│   └── FrameScreen*.js     # Additional screens
└── README.md           # Project documentation
```

## 🚀 Getting Started

### Prerequisites

Before running the app, make sure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **Expo CLI**
- **Android Studio** (for Android development)
- **Xcode** (for iOS development, macOS only)

Note: Make sure you have installed native code dependencies [here](https://reactnative.dev/docs/environment-setup#installing-dependencies)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Fitness_Go
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Expo CLI globally** (if not already installed)
   ```bash
   npm install -g expo-cli
   # or
   npm install -g @expo/cli
   ```

### Running the Application

#### Start the development server
```bash
npx expo start
```

#### Run on iOS (macOS only)
- Press `i` in the terminal to view on iOS simulator
- Or follow the instructions [here](https://docs.expo.dev/workflow/run-on-device/) to run on a physical device

#### Run on Android
- Press `a` in the terminal to view on Android Virtual Device
- Or follow the instructions [here](https://docs.expo.dev/workflow/run-on-device/) to run on a physical device

#### Alternative Commands
```bash
# Start with specific platform
npm run android    # Start with Android
npm run ios        # Start with iOS  
npm run web        # Start with Web
```

### Development Setup

1. **Using Expo Go App** (Recommended for beginners)
   - Install Expo Go on your mobile device
   - Scan the QR code from the terminal/browser
   - The app will load on your device

2. **Using Android Studio/Xcode**
   - Set up Android Studio with Android SDK
   - Configure emulators or connect physical devices
   - Run the respective platform commands

## 📱 App Screens

The application includes multiple screens organized as follows:

- **AndroidLarge1-8**: Main application flow screens
- **AndroidLarge11, 21**: Additional feature screens  
- **FrameScreen1-14**: Supplementary screens for various functionalities

### Key Screens:
- **Profile Creation** (AndroidLarge1): User registration with personal details
- **Main Dashboard**: Central hub for navigation
- **Workout Screens**: Exercise routines and demonstrations
- **Settings & Configuration**: App customization options

## 🎨 Styling & Design

The app uses a custom styling system defined in `GlobalStyles.js` with:
- **Custom Color Palette**: Dark slate blue theme with light sky blue accents
- **Typography**: Multiple font families (Montserrat, Inter, Open Sans, Iceberg)
- **Responsive Design**: Optimized for various screen sizes
- **Modern UI Elements**: Rounded corners, shadows, and smooth transitions

## 🔧 Configuration

### Expo Configuration (`app.json`)
- App name: "fitness_go"
- Version: 1.0.0
- Orientation: Portrait
- Custom splash screen and app icon

### Metro Configuration
- Custom asset extensions for various media types
- Optimized bundling for React Native

## 📦 Dependencies Overview

### Core Dependencies
- React Native ecosystem for mobile development
- Expo for simplified development and deployment
- React Navigation for seamless screen transitions

### UI & UX Dependencies
- Gesture handling for interactive elements
- Animation libraries for smooth user experience
- Video and GIF support for rich media content

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is part of an academic assignment for Introduction to Software Engineering course.

## 🐛 Troubleshooting

### Common Issues

1. **Metro bundler issues**
   ```bash
   npx react-native start --reset-cache
   ```

2. **Node modules issues**
   ```bash
   rm -rf node_modules
   npm install
   ```

3. **Expo CLI issues**
   ```bash
   npm install -g @expo/cli@latest
   ```

### Support

For issues and questions:
- Check the [Expo documentation](https://docs.expo.dev/)
- Review [React Native documentation](https://reactnative.dev/docs/getting-started)
- Search existing issues in the repository

## 📞 Contact

For questions about this project, please reach out to the development team.

---

**Built with ❤️ using React Native and Expo**