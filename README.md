<div align="center">

# ⚡ Neon Tic-Tac-Toe
### *Premium Cyberpunk Edition*

![GitHub Pages Deployment](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-00ffcc?style=for-the-badge&logo=github&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-blueviolet?style=for-the-badge)

<br />

<a href="https://wantedfelconer.github.io/tic-tac-toe" target="_blank">
  <img src="https://img.shields.io/badge/🚀_PLAY_NOW-ONLINE_DEMO-FF0055?style=for-the-badge&logoColor=white" alt="Play Live Demo" height="45" />
</a>

<br /><br />

**[🌐 Live Demo](https://wantedfelconer.github.io/tic-tac-toe)** &nbsp;•&nbsp; **[✨ Features](#-key-features)** &nbsp;•&nbsp; **[🤖 Minimax AI](#-unbeatable-minimax-ai)** &nbsp;•&nbsp; **[🚀 Quick Start](#-quick-start)**

---

</div>

## 🌌 Overview

**Neon Tic-Tac-Toe** is a sleek, modern, web-based implementation of the classic game built with vanilla HTML5, CSS3, and JavaScript (ES6+). Styled with a dark **cyberpunk glassmorphism** theme, it combines vibrant neon accents, reactive particle canvas animations, procedural audio effects, and an unbeatable AI opponent powered by the **Minimax algorithm**.

Whether you're challenging a friend locally or testing your tactics against an AI that never makes a mistake, this web app delivers a fast, responsive, and visual experience on all screen sizes.

---

## ✨ Key Features

| Feature | Description |
| :--- | :--- |
| 🤖 **Unbeatable AI** | Play against an AI featuring **Easy**, **Medium**, and **Impossible** difficulties (powered by recursive Minimax decision trees). |
| 👥 **2-Player Local Mode** | Classic pass-and-play local multiplayer on a single device. |
| 🔊 **Procedural Web Audio SFX** | Dynamic sound effects synthesised in real time using the **Web Audio API** (zero external MP3 files needed). |
| 🌌 **Interactive Canvas Backdrop** | Dynamic particle engine canvas with subtle neon motion that reacts to screen size and theme aesthetics. |
| 🎉 **Victory Celebrations** | SVG winning line animations and custom interactive **confetti canvas particle system** upon game victory. |
| 💎 **Cyberpunk Glassmorphic Design** | Modern frosted-glass UI cards, glowing neon borders, smooth CSS transitions, and HSL-tailored color accents. |
| 📱 **Fully Responsive & Accessible** | Designed mobile-first with ARIA tab controls, touch optimization, and seamless viewport adaptation. |

---

## 🌐 Live Hosting & Deployment

The application is deployed live on GitHub Pages and can be accessed directly here:

👉 **[https://wantedfelconer.github.io/tic-tac-toe](https://wantedfelconer.github.io/tic-tac-toe)**

---

## 🤖 Unbeatable Minimax AI

The **Impossible** difficulty setting implements the **Minimax Decision Algorithm**, a recursive depth-first search approach commonly used in decision theory and game logic.

### How it works:
1. **State Evaluation:** The AI recursively explores all available legal moves until reaching terminal states (Win, Lose, or Draw).
2. **Score Calculation:** 
   - **AI Win:** `+10` points (minus tree depth to prefer faster wins).
   - **Player Win:** `-10` points (plus tree depth to delay losses).
   - **Tie:** `0` points.
3. **Optimal Selection:** The algorithm alternates between maximizing the AI's score and minimizing the opponent's best possible countermove, ensuring the AI is **mathematically impossible to defeat**.

---

## 🛠️ Tech Stack & Architecture

- **Structure:** [HTML5](https://developer.mozilla.org/en-US/docs/Web/HTML) with semantic landmark elements and full ARIA accessibility tags.
- **Styling:** Custom [CSS3](https://developer.mozilla.org/en-US/docs/Web/CSS) using CSS variables, Flexbox, CSS Grid, backdrop-filter blurs, and keyframe glow animations.
- **Typography:** Google Fonts (`Outfit` & `Space Grotesk`) paired with [Font Awesome 6](https://fontawesome.com/) icons.
- **Logic Engine:** Vanilla [JavaScript (ES6+)](https://developer.mozilla.org/en-US/docs/Web/JavaScript) utilizing:
  - **HTML5 Canvas API:** Dual canvases for background ambient particles and victory confetti burst.
  - **Web Audio API:** Oscillator and Gain nodes for instant, lag-free sound synthesis.

---

## 📁 Project Structure

```text
tic-tac-toe/
├── 📄 index.html        # Main app markup, scoreboard, grid structure & modal overlays
├── 🎨 style.css         # Glassmorphism design system, neon theme tokens & responsive layout
└── ⚡ script.js        # Game state engine, Minimax algorithm, Audio synthesizer & Canvas FX
```

---

## 🚀 Quick Start (Local Setup)

No build tools, bundlers, or external `npm` dependencies required!

### 1. Clone the repository
```bash
git clone https://github.com/wantedfelconer/tic-tac-toe.git
cd tic-tac-toe
```

### 2. Open in Browser
Simply double-click `index.html` or open it in any modern web browser.

*Alternatively, run a local development server:*

```bash
# Using VS Code Live Server extension OR Python HTTP server
python -m http.server 8000
```
Then visit `http://localhost:8000` in your web browser.

---

## 🎮 How to Play

1. Select your preferred mode at the top (**2 Player** or **vs AI**).
2. If playing **vs AI**, select your desired difficulty level (*Easy*, *Medium*, or *Impossible*).
3. Tap or click on any grid cell to place your symbol (`X` or `O`).
4. Align **3 symbols** horizontally, vertically, or diagonally to secure victory!
5. Use the **Restart Board** button to quickly start a new round or **Reset Scores** to wipe the scoreboard.

---

## 🤝 Contributing

Contributions, feedback, and feature ideas are always welcome!
1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git checkout -b feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

<br />

<div align="center">
  <sub>Crafted with ❤️ and Neon Glow by <a href="https://github.com/wantedfelconer">wantedfelconer</a></sub>
</div>
