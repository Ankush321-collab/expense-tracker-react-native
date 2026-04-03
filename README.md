 # Expense Tracker App
 
A React Native + Expo app to track income and expenses with categories, monthly reporting, and local data persistence.
<div align="center">
 
## Project Overview
[![Expo](https://img.shields.io/badge/Expo-54.0.33-000020?style=flat&logo=expo)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React%20Native-0.81.5-61DAFB?style=flat&logo=react)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-3178C6?style=flat&logo=typescript)](https://www.typescriptlang.org)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
 
This project is built with Expo Router and TypeScript.
![alt text](<WhatsApp Image 2026-03-23 at 11.14.04 PM.jpeg>)
A modern, cross-platform mobile application for tracking personal finances with intuitive categorization, visual reporting, and seamless local data persistence.
 
It includes:
- Add income and expense transactions
- Category selection (Food, Travel, Shopping, Bills, Health, Salary, Freelance, Other)
- Monthly category report (bar-style chart)
- Local data storage using AsyncStorage
- Multi-page navigation (Home <-> Details)
[Features](#features) • [Installation](#installation) • [Usage](#usage) • [Contributing](#contributing)

</div>

## Features

- **Transaction Management**: Add income and expense entries with descriptions and amounts
- **Smart Categorization**: Organize transactions into categories:
  - Expenses: Food, Travel, Shopping, Bills, Health, Other
  - Income: Salary, Freelance, Other
- **Visual Analytics**: Monthly category reports with bar-style charts for quick financial insights
- **Persistent Storage**: Local data storage using AsyncStorage ensures your data survives app restarts
- **Cross-Platform**: Runs on Android, iOS, and Web using Expo
- **Type-Safe**: Built with TypeScript for robust, maintainable code
- **Modern Navigation**: Multi-page navigation using Expo Router with stack transitions

## Screenshots

<div align="center">

![App Screenshot](<./assets/images/screenshot.jpeg>)

*Main dashboard showing transaction list and category breakdown*

</div>
 
 ## Tech Stack
 
- Expo SDK 54
- React Native 0.81
- Expo Router
- TypeScript
- AsyncStorage (`@react-native-async-storage/async-storage`)
- **[Expo SDK 54](https://expo.dev)**: Development platform for universal React applications
- **[React Native 0.81](https://reactnative.dev)**: Framework for building native apps with React
- **[Expo Router](https://docs.expo.dev/router/introduction/)**: File-based routing for React Native
- **[TypeScript](https://www.typescriptlang.org/)**: Static type checking
- **[AsyncStorage](https://github.com/react-native-async-storage/async-storage)**: Local key-value storage system
 
## Run The App
## Prerequisites
 
### 1. Install dependencies
Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- [npm](https://www.npmjs.com/) or [Yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (`npm install -g expo-cli`)
- For mobile development:
  - **iOS**: macOS with Xcode (for iOS simulator)
  - **Android**: Android Studio with SDK and emulator, or a physical device with USB debugging

## Installation

### 1. Clone the repository
 
 ```bash
git clone https://github.com/Ankush321-collab/expense-tracker-react-native.git
cd expense-tracker-react-native
```

### 2. Install dependencies

```bash
 npm install
# or
yarn install
 ```
 
### 2. Start the development server
### 3. Start the development server
 
 ```bash
 npm run start
# or
expo start
 ```
 
### 3. Open on a platform
### 4. Open on your preferred platform
 
For Android:
Press the corresponding key in the terminal:
- **a**: Open on Android emulator/device
- **i**: Open on iOS simulator (macOS only)
- **w**: Open in web browser
 
```bash
npm run android
```
Or use the specific commands:
 
For iOS:
```bash
# Android
npm run android
 
```bash
# iOS
 npm run ios
```
 
For Web:

```bash
# Web
 npm run web
 ```
 
## Project Structure

```
expense-tracker-react-native/
├── app/                    # Expo Router pages
│   ├── _layout.tsx        # Root layout with navigation configuration
│   ├── index.tsx          # Home screen - Main expense tracker UI
│   ├── details.tsx        # Details page with navigation demo
│   └── modal.tsx          # Modal screen
├── pages/                 # Additional page components
│   └── profile.tsx        # Reusable summary card component
├── assets/                # Static assets (images, fonts)
├── components/            # Reusable React components
├── constants/             # App constants and configuration
├── hooks/                 # Custom React hooks
├── scripts/               # Utility scripts
├── package.json           # Dependencies and scripts
└── app.json              # Expo configuration
```

## Usage

### Adding Transactions

1. Launch the app on your device
2. On the home screen, enter transaction details:
   - Description (e.g., "Grocery Shopping")
   - Amount
   - Type (Income/Expense)
   - Category
3. Tap "Add Transaction" to save

### Viewing Reports

- Navigate to the details page to view monthly category breakdowns
- Visual bar charts show spending patterns across categories

### Data Management

All transactions are automatically saved to device storage and persist between app sessions. No internet connection required after initial setup.

 ## Available Scripts
 
- `npm run start` - Start Expo dev server
- `npm run android` - Open Android target
- `npm run ios` - Open iOS target
- `npm run web` - Open Web target
- `npm run lint` - Run lint checks
- `npm run reset-project` - Reset starter project structure
| Command | Description |
|---------|-------------|
| `npm run start` | Start the Expo development server |
| `npm run android` | Start and open on Android |
| `npm run ios` | Start and open on iOS (macOS only) |
| `npm run web` | Start and open in web browser |
| `npm run lint` | Run ESLint for code quality checks |
| `npm run reset-project` | Reset project to starter template |
 
## Main Routes
## Data Persistence
 
- `/` - Home expense tracker screen
- `/details` - Example second page with Back and Home navigation
- `/modal` - Modal screen
Transactions are securely stored locally using **AsyncStorage** under the key:
 
## Important Files
```
expense-tracker-transactions-v1
```
 
- `app/index.tsx` - Main tracker UI and transaction logic
- `pages/profile.tsx` - Reusable summary card (balance, income, expense)
- `app/details.tsx` - Additional page for navigation demo
- `app/_layout.tsx` - Stack navigation configuration
This implementation ensures:
- ✅ Data persists after app restarts
- ✅ Works offline without internet connectivity
- ✅ Privacy - data remains on your device
- ⚠️ Data is device-specific (not synced across devices)
 
## Data Persistence
### Storage Schema
 
Transactions are saved locally with AsyncStorage under the key:
```typescript
interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: string; // ISO 8601 format
}
```
 
- `expense-tracker-transactions-v1`
## Navigation Routes
 
This means data remains available after app restarts on the same device.
| Route | Description |
|-------|-------------|
| `/` | Home - Main expense tracker interface |
| `/details` | Monthly reports and category analytics |
| `/modal` | Modal overlay for additional actions |

## Troubleshooting

### Common Issues

**Metro bundler keeps crashing**
```bash
# Clear cache and restart
npm run start -- --clear
# or
expo start -c
```

**AsyncStorage warnings**
Ensure `@react-native-async-storage/async-storage` is properly linked:
```bash
npx expo install @react-native-async-storage/async-storage
```

**iOS build fails**
Make sure CocoaPods are installed:
```bash
cd ios && pod install && cd ..
```

**Type errors**
Run TypeScript compiler to check for type issues:
```bash
npx tsc --noEmit
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built with [Expo](https://expo.dev)
- Icons by [Expo Vector Icons](https://docs.expo.dev/guides/icons/)
- Storage powered by [AsyncStorage](https://react-native-async-storage.github.io/async-storage/)

---

<div align="center">

**[⬆ Back to Top](#expense-tracker-app)**

Made with ❤️ using React Native and Expo

</div>
