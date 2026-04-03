# Expense Tracker App
# 💰 Expense Tracker App
 
A React Native + Expo app to track income and expenses with categories, monthly reporting, and local data persistence.
[![React Native](https://img.shields.io/badge/React%20Native-0.81.5-blue.svg)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-SDK%2054-black.svg)](https://expo.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-blue.svg)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
 
## Project Overview
A modern, cross-platform mobile application built with **React Native** and **Expo** to help you track income and expenses with categorized transactions, monthly reporting, and persistent local storage.
 
This project is built with Expo Router and TypeScript.
![alt text](<WhatsApp Image 2026-03-23 at 11.14.04 PM.jpeg>)
## 📱 Overview
 
It includes:
- Add income and expense transactions
- Category selection (Food, Travel, Shopping, Bills, Health, Salary, Freelance, Other)
- Monthly category report (bar-style chart)
- Local data storage using AsyncStorage
- Multi-page navigation (Home <-> Details)
Expense Tracker is a personal finance management app that helps you monitor your daily spending and income. Built with **Expo Router** and **TypeScript**, it offers a smooth user experience with intuitive navigation and real-time balance calculations.
 
## Tech Stack
![App Screenshot](<WhatsApp Image 2026-03-23 at 11.14.04 PM.jpeg>)
 
- Expo SDK 54
- React Native 0.81
- Expo Router
- TypeScript
- AsyncStorage (`@react-native-async-storage/async-storage`)
## ✨ Features
 
## Run The App
- **💵 Transaction Management**: Add income and expense transactions with ease
- **🏷️ Smart Categorization**: Organize transactions into categories:
  - **Expenses**: Food, Travel, Shopping, Bills, Health, Other
  - **Income**: Salary, Freelance, Other
- **📊 Visual Analytics**: Monthly category reports with bar-style charts
- **💾 Persistent Storage**: Local data storage using AsyncStorage - your data stays on your device
- **🎨 Modern UI**: Clean, intuitive interface with Expo Router navigation
- **📱 Cross-Platform**: Works on iOS, Android, and Web
 
### 1. Install dependencies
## 🛠️ Tech Stack
 
```bash
npm install
```
- **Framework**: [Expo SDK 54](https://expo.dev/) with [Expo Router](https://docs.expo.dev/router/introduction/)
- **Runtime**: [React Native 0.81.5](https://reactnative.dev/)
- **Language**: [TypeScript 5.9.2](https://www.typescriptlang.org/)
- **Storage**: [@react-native-async-storage/async-storage](https://github.com/react-native-async-storage/async-storage)
- **Navigation**: Expo Router (File-based routing)
- **UI Components**: React Native core components + Expo Vector Icons
- **Animation**: React Native Reanimated
 
### 2. Start the development server
## 🚀 Getting Started
 
```bash
npm run start
```
### Prerequisites
 
### 3. Open on a platform
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (optional, but recommended)
- [iOS Simulator](https://docs.expo.dev/workflow/ios-simulator/) (for iOS development on Mac)
- [Android Studio](https://docs.expo.dev/workflow/android-studio-emulator/) (for Android development)
 
For Android:
### Installation
 
```bash
npm run android
```
1. **Clone the repository**
   ```bash
   git clone https://github.com/Ankush321-collab/expense-tracker-react-native.git
   cd expense-tracker-react-native
   ```
 
For iOS:
2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```
 
```bash
npm run ios
```
3. **Start the development server**
   ```bash
   npm run start
   # or
   yarn start
   ```
 
For Web:
4. **Run on your preferred platform**
   ```bash
   # iOS
   npm run ios
   
   # Android
   npm run android
   
   # Web
   npm run web
   ```
 
```bash
npm run web
```
## 📋 Available Scripts
 
## Available Scripts
| Script | Description |
|--------|-------------|
| `npm run start` | Start the Expo development server |
| `npm run android` | Open on Android emulator/device |
| `npm run ios` | Open on iOS simulator/device |
| `npm run web` | Open in web browser |
| `npm run lint` | Run ESLint checks |
| `npm run reset-project` | Reset to starter project structure |
 
- `npm run start` - Start Expo dev server
- `npm run android` - Open Android target
- `npm run ios` - Open iOS target
- `npm run web` - Open Web target
- `npm run lint` - Run lint checks
- `npm run reset-project` - Reset starter project structure
## 🗂️ Project Structure
 
## Main Routes
```
expense-tracker-react-native/
├── app/                      # Main application screens (Expo Router)
│   ├── _layout.tsx           # Root layout with navigation configuration
│   ├── index.tsx             # Home screen - Main expense tracker UI
│   ├── details.tsx           # Details page with navigation demo
│   └── modal.tsx             # Modal screen component
├── components/               # Reusable UI components
│   └── (project components)
├── pages/                    # Additional page components
│   └── profile.tsx           # Summary card component (balance, income, expense)
├── assets/                   # Static assets (images, fonts)
├── scripts/                  # Utility scripts
├── app.json                  # Expo configuration
├── package.json              # Dependencies and scripts
└── README.md                 # Project documentation
```
 
- `/` - Home expense tracker screen
- `/details` - Example second page with Back and Home navigation
- `/modal` - Modal screen
## 🛣️ Navigation Routes
 
## Important Files
| Route | Description |
|-------|-------------|
| `/` | Home screen - Main expense tracker with transaction list |
| `/details` | Secondary page demonstrating navigation |
| `/modal` | Modal overlay screen |
 
- `app/index.tsx` - Main tracker UI and transaction logic
- `pages/profile.tsx` - Reusable summary card (balance, income, expense)
- `app/details.tsx` - Additional page for navigation demo
- `app/_layout.tsx` - Stack navigation configuration
## 💾 Data Persistence
 
## Data Persistence
Transactions are securely stored locally using **AsyncStorage** under the key:
 
Transactions are saved locally with AsyncStorage under the key:
- `expense-tracker-transactions-v1`
 
- `expense-tracker-transactions-v1`
> **Note**: Data persists across app restarts on the same device. Clearing app data or uninstalling the app will remove all stored transactions.
 
This means data remains available after app restarts on the same device.
## 🎯 Key Components
 
- **Transaction Form**: Add new income/expense entries with category selection
- **Summary Cards**: Real-time display of total balance, income, and expenses
- **Category Chart**: Visual representation of spending by category
- **Transaction List**: Scrollable history of all transactions with delete functionality
 
## 🔧 Troubleshooting
 
### Common Issues
 
1. **Metro bundler cache issues**
   ```bash
   npm start -- --clear
   ```
 
2. **iOS build fails**
   - Ensure Xcode is installed (Mac only)
   - Run `cd ios && pod install` if using bare workflow
 
3. **Android build fails**
   - Ensure Android Studio and SDK are properly configured
   - Check that `local.properties` is configured correctly
 
4. **AsyncStorage issues**
   - Ensure `@react-native-async-storage/async-storage` is properly linked
   - Run `expo prebuild` if necessary
 
## 🤝 Contributing
 
Contributions are welcome! Please feel free to submit a Pull Request.
 
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
 
## 📄 License
 
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
 
## 🙏 Acknowledgments
 
- [Expo](https://expo.dev/) for the amazing development platform
- [React Native](https://reactnative.dev/) community for continuous support
- [React Native Async Storage](https://github.com/react-native-async-storage/async-storage) for local data persistence
 
---
 
**Made with ❤️ by [Ankush321-collab](https://github.com/Ankush321-collab)**

⭐ Star this repo if you find it helpful!
