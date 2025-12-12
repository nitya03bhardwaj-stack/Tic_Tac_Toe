# Tic Tac Toe (React Native)

A simple and clean 3x3 Tic Tac Toe game built using React Native. The app supports two-player gameplay on the same device, highlights the winning combination with a strike-through line, and shows toast-style alerts using `react-native-snackbar`.

## 📱 Features

* Classic 3x3 Tic Tac Toe board
* Two-player mode (X vs O)
* Winning line overlay for all win conditions
* Snackbar alerts for invalid moves and game results
* Reset game option
* Modular components (Icons, Strike, Board)

## 🛠️ Tech Stack

* **React Native**
* **TypeScript / JavaScript**
* **react-native-snackbar** for notifications
* **react-native-vector-icons** (if used for icons)

## 📂 Project Structure (example)

```
Tic_Tac_Toe/
│── components/
│   ├── Icons.tsx
│   ├── Strike.tsx
│── App.tsx
│── package.json
│── README.md
```

## ▶️ Running the App

### 1. Install dependencies

```
npm install
```

### 2. Start Metro bundler

```
npx react-native start
```

### 3. Run on Android

```
npx react-native run-android
```

### 4. Run on iOS (macOS only)

```
npx react-native run-ios
```

## 🎮 How It Works

* Tap on any empty square to place **X** or **O**.
* The game alternates turns automatically.
* When a player wins, a strike line appears over the winning row, column, or diagonal.
* Snackbar shows win message or draw.
* Press **Reset** to start a new game.

## ✨ Components Overview

### **Icons.tsx**

Handles rendering X or O icons visually.

### **Strike.tsx**

Draws the overlay line for the winning combination.

### **App.tsx**

Main logic:

* Game state
* Turn switching
* Win detection
* Rendering grid
* Reset handler

## 🚧 Common Issues

### **Module resolution error for components**

If you see something like:

```
Unable to resolve module ./src or ./components
```

Fix: Check your import path

```
import Icons from './components/Icons';
```

Ensure folder spelling is correct.

## 📜 License

This project is open-source and free to use.

## 🙌 Contribution

Feel free to submit PRs or open issues for improvements.
