# Expense Tracker App

A React Native + Expo app to track income and expenses with categories, monthly reporting, and local data persistence.

## Project Overview

This project is built with Expo Router and TypeScript.
![alt text](<WhatsApp Image 2026-03-23 at 11.14.04 PM.jpeg>)

It includes:
- Add income and expense transactions
- Category selection (Food, Travel, Shopping, Bills, Health, Salary, Freelance, Other)
- Monthly category report (bar-style chart)
- Local data storage using AsyncStorage
- Multi-page navigation (Home <-> Details)

## Tech Stack

- Expo SDK 54
- React Native 0.81
- Expo Router
- TypeScript
- AsyncStorage (`@react-native-async-storage/async-storage`)

## Run The App

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run start
```

### 3. Open on a platform

For Android:

```bash
npm run android
```

For iOS:

```bash
npm run ios
```

For Web:

```bash
npm run web
```

## Available Scripts

- `npm run start` - Start Expo dev server
- `npm run android` - Open Android target
- `npm run ios` - Open iOS target
- `npm run web` - Open Web target
- `npm run lint` - Run lint checks
- `npm run reset-project` - Reset starter project structure

## Main Routes

- `/` - Home expense tracker screen
- `/details` - Example second page with Back and Home navigation
- `/modal` - Modal screen

## Important Files

- `app/index.tsx` - Main tracker UI and transaction logic
- `pages/profile.tsx` - Reusable summary card (balance, income, expense)
- `app/details.tsx` - Additional page for navigation demo
- `app/_layout.tsx` - Stack navigation configuration

## Data Persistence

Transactions are saved locally with AsyncStorage under the key:

- `expense-tracker-transactions-v1`

This means data remains available after app restarts on the same device.
