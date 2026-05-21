# Rolling Shapes Tic Tac Toe

A modern browser-based Tic Tac Toe game built using **HTML, CSS, and JavaScript** with exciting custom mechanics like:

* ⏳ Turn Timer
* 🔄 Rolling/Disappearing Pieces
* 🎨 Custom Shapes & Colors
* 🕹️ Multiple Game Modes
* ✨ Animated UI

---

# 🎮 Game Overview

This project is an advanced version of the classic Tic Tac Toe game.

Unlike traditional Tic Tac Toe:

* the board never stays permanently full,
* pieces can disappear,
* players are under time pressure,
* and players can customize their appearance.

The game runs completely in the browser using pure frontend technologies.

---

# 📂 Project Structure

```text
project-folder/
│
├── index.html     # Main HTML structure
├── style.css      # Styling and animations
└── script.js      # Game logic
```

---

# 🚀 Features

## ✅ Welcome & Instructions Screens

* Interactive multi-screen flow
* Beginner-friendly instructions

---

## ✅ Two Game Modes

### 1. Classic Mode

Traditional Tic Tac Toe gameplay:

* Player 1 → X
* Player 2 → O

---

### 2. Twist Mode

Players can customize:

* Shapes
* Colors

Available Shapes:

* ● Circle
* ▲ Triangle
* ■ Square
* ⬭ Hexagon

---

## ✅ Turn Timer System

Each player gets:

* **10 seconds per move**

If time runs out:

* one random piece of that player disappears automatically.

---

## ✅ Rolling Board Mechanic

When the board becomes full:

* random pieces disappear automatically.

This keeps the game dynamic and prevents board locking.

---

## ✅ Winner Detection

The game checks:

* rows
* columns
* diagonals

The first player to connect 3 symbols wins.

---

## ✅ Animated UI

Includes:

* hover effects
* popup winner message
* smooth transitions
* interactive selections

---

# 🛠️ Technologies Used

| Technology           | Purpose          |
| -------------------- | ---------------- |
| HTML5                | Structure        |
| CSS3                 | Styling & Layout |
| JavaScript (Vanilla) | Game Logic       |

---

# 📜 How to Run

## Method 1 — Open Directly

1. Download the project files.
2. Keep all files in the same folder.
3. Open `index.html` in a browser.

---

## Method 2 — Using VS Code Live Server

1. Install VS Code
2. Install the **Live Server** extension
3. Open the project folder
4. Right click `index.html`
5. Select **Open with Live Server**

---

# 🎯 Gameplay Rules

## Classic Mode

* Players alternate turns.
* Fill cells with X or O.
* Create a line of 3 to win.

---

## Twist Mode

* Players choose custom shape and color.
* Gameplay rules remain the same.

---

## Timer Rule

* Every turn has a 10-second limit.
* Timeout removes one random piece.

---

## Rolling Rule

When the board is full:

* random pieces are removed from both players.

---

# 🧠 Game Logic Overview

## Board Representation

```javascript
let gameState = Array(9).fill(null);
```

Stores the current state of the board.

---

## Winner Checking

Winning combinations:

```javascript
[
 [0,1,2],
 [3,4,5],
 [6,7,8],
 [0,3,6],
 [1,4,7],
 [2,5,8],
 [0,4,8],
 [2,4,6]
]
```

---

## Timer System

```javascript
setInterval(()=>{
    timeLeft--;
},1000);
```

Handles countdown timing for each turn.

---

## Dynamic Board Generation

```javascript
for(let i=0;i<9;i++)
```

Creates clickable cells dynamically.

---

# 🎨 UI Design

Theme:

* pastel colors
* centered layout
* large buttons
* smooth animations

Uses:

* CSS Grid
* Flexbox
* hover transitions

---

# 🔮 Future Improvements

Potential upgrades:

* 🤖 AI opponent
* 🌐 Online multiplayer
* 🔊 Sound effects
* 📱 Better mobile responsiveness
* 🏆 Scoreboard system
* 💾 Save game progress
* 🎞️ Better animations
* 🎚️ Difficulty levels

---

# 📸 Screens Included

The project contains:

1. Welcome Screen
2. Instructions Screen
3. Mode Selection Screen
4. Player Customization Screen
5. Main Game Board

---

# 👨‍💻 Author

Frontend JavaScript mini-game project created for learning:

* DOM manipulation
* event handling
* timers
* game state management
* CSS animations

---

# ⭐ Summary

Rolling Shapes Tic Tac Toe is a creative twist on the classic game featuring:

* dynamic gameplay,
* timers,
* disappearing pieces,
* and customizable player styles.

It demonstrates practical frontend development concepts while providing an engaging and interactive gaming experience.
