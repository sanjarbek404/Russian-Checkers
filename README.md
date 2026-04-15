# Russian Checkers - Shashka

A modern, interactive web-based implementation of Russian Checkers (Шашка/Shashka) built with React, TypeScript, and Vite. Challenge an intelligent AI opponent or play against a friend in this classic board game featuring "Flying Kings."

![Version](https://img.shields.io/badge/version-0.0.0-blue)
![React](https://img.shields.io/badge/react-19.0.0-61dafb)
![TypeScript](https://img.shields.io/badge/typescript-5.8.2-3178c6)

## 🎮 Features

- **Intelligent AI Opponent**: Minimax algorithm with alpha-beta pruning for challenging gameplay
- **Multiple Difficulty Levels**: Easy, Medium, and Hard AI difficulty settings
- **Game Modes**:
  - Player vs AI (PvE)
  - Player vs Player (PvP) - local multiplayer
- **Full Russian Checkers Rules**:
  - Standard piece movement with mandatory jump rule
  - Flying Kings that move diagonally unlimited squares
  - Forced capture mechanic with multi-jump support
  - Automatic king promotion on opposing back row
- **Rich User Interface**:
  - Beautiful gradient background design
  - Smooth animations with Framer Motion
  - Visual feedback for valid moves
  - Real-time game status display
- **Sound Effects**: Procedurally generated audio for moves and captures
- **Game Controls**: Undo moves, restart game, reload prompts
- **Progressive Web App (PWA)**: Works offline and installable as a standalone app
- **Responsive Design**: Tailwind CSS styling for all screen sizes
- **State Persistence**: Game state is saved automatically using Zustand

## 📋 Game Rules (Russian Checkers)

### Objective
Be the first to eliminate all opponent pieces or block them so they cannot move.

### Basic Mechanics
- **Board**: 8x8 board with alternating dark and light squares; pieces occupy only dark squares
- **Moving Pieces**: 
  - Regular pieces move diagonally forward one square
  - Multiple consecutive jumps are mandatory when available
  - Pieces promote to Kings when reaching the opponent's back row
- **Kings**:
  - Called "Flying Kings" in Russian Checkers
  - Can move and capture diagonally any number of squares
  - More powerful than regular pieces
- **Capturing**:
  - Pieces are captured by jumping over them to an empty square
  - Captured pieces are immediately removed from the board
  - Multi-jump sequences (jumping multiple pieces in one turn) are mandatory
- **Winning**: 
  - Capture all opponent pieces, or
  - Block all opponent pieces so they cannot move

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn package manager

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd Shashka
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The application will start on `http://localhost:3000`

### Build for Production

```bash
npm run build
```

Optimized build output will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 🎯 How to Play

1. **Select Game Mode**: Choose between Player vs AI or Player vs Player
2. **Choose Difficulty** (for AI mode): Select Easy, Medium, or Hard
3. **Make Moves**: 
   - Click on a piece to select it (green highlight shows selected piece)
   - Valid moves will be highlighted
   - Click a highlighted square to move your piece
4. **Game Status**: Watch the status bar for game information and turn indicators
5. **Controls**:
   - **Undo**: Revert the last move
   - **New Game**: Start a fresh game
   - **Reload**: Refresh the game interface

## 🏗️ Project Structure

```
Shashka/
├── src/
│   ├── components/           # React UI components
│   │   ├── Board.tsx        # Game board display and interaction
│   │   ├── Controls.tsx     # Game control buttons
│   │   ├── GameStatus.tsx   # Current game status display
│   │   ├── Piece.tsx        # Individual piece component
│   │   ├── Square.tsx       # Individual board square component
│   │   └── ReloadPrompt.tsx # Reload confirmation dialog
│   ├── game/                # Game logic and AI
│   │   ├── types.ts         # TypeScript interfaces and types
│   │   ├── logic.ts         # Core game rules and move validation
│   │   └── ai.ts            # AI opponent with minimax algorithm
│   ├── store/
│   │   └── useGameStore.ts  # Zustand state management store
│   ├── utils/
│   │   └── audio.ts         # Sound effect generation
│   ├── App.tsx              # Main application component
│   ├── main.tsx             # React entry point
│   ├── index.css            # Global styles
│   └── vite-env.d.ts        # Vite environment types
├── package.json             # Project dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite build configuration
└── README.md                # This file
```

## 🛠️ Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Build optimized production bundle |
| `npm run preview` | Preview production build locally |
| `npm run clean` | Remove build output directory |
| `npm run lint` | Run TypeScript type checking |

## 📦 Technology Stack

### Frontend Framework
- **React** (19.0.0) - UI library
- **TypeScript** - Static typing
- **Vite** (6.2.0) - Build tool and dev server

### Styling & UI
- **Tailwind CSS** (4.1.14) - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **clsx** - Conditional className utility

### State Management
- **Zustand** (5.0.12) - Lightweight state management

### AI & Game Logic
- **Minimax Algorithm** with alpha-beta pruning for intelligent AI moves
- **Board state representation** using 2D arrays
- **Move validation** and rule enforcement

### Development
- **TypeScript** for type safety
- **Autoprefixer** - CSS vendor prefixing
- **Tailwind Merge** - Merge Tailwind classes efficiently
- **Express** - Backend server (optional)
- **Dotenv** - Environment variable management

### PWA Support
- **Vite Plugin PWA** (1.2.0) - Progressive Web App functionality

## 🤖 AI System

The AI opponent uses the **Minimax algorithm with alpha-beta pruning** to calculate optimal moves:

- **Evaluation Function**: Scores board positions based on:
  - Piece count (regular pieces worth 1 point, Kings worth 5 points)
  - Center control advantage
  - Back row positioning advantage
- **Search Depth** (varies by difficulty):
  - **Easy**: Limited lookahead depth for quick, sometimes suboptimal moves
  - **Medium**: Balanced search depth for competitive gameplay
  - **Hard**: Deep search with sophisticated board evaluation
- **Multi-jump Handling**: AI correctly evaluates complex capture sequences

## 🎨 Game Interface

- **Dark theme** with gradient background
- **Color-coded elements**:
  - Red pieces: Player or AI
  - Black pieces: Opponent
  - Green highlight: Selected piece
  - Cyan highlight: Valid move destinations
- **Responsive layout** that adapts to different screen sizes
- **Real-time updates** of game status and valid moves

## 💾 State Management

Game state is managed using **Zustand** with persistence middleware:
- Board state
- Current player turn
- Selected piece position
- Valid moves for current selection
- Game mode and difficulty settings
- Winner status
- Move history for undo functionality
- AI turn indicator

## 🔊 Audio Effects

Procedurally generated sound effects using Web Audio API:
- **Move sound**: 400Hz to 600Hz frequency sweep for piece movements
- **Capture sound**: Different frequency pattern for piece captures
- **Audio Context**: Proper initialization and resumption for web compatibility

## 🌐 PWA Features

The application is configured as a Progressive Web App:
- Installable on supported browsers
- Works offline (with cached assets)
- Native-like experience
- Installable from browser's "Install" option

## 🐛 Known Limitations & Future Improvements

- Multi-jump sequences are processed one jump at a time
- AI only considers captured pieces for forced jumps after initial move
- No multiplayer over network (local only for PvP)
- No game replays or move notation system
- No opening/endgame book for AI optimization

## 🔧 Development Setup

### Prerequisites
- Node.js 18+
- npm or yarn

### Local Development

```bash
# Install dependencies
npm install

# Start dev server with hot reload
npm run dev

# Type checking
npm run lint

# Build for production
npm run build
```

## 📄 License

This project is provided as-is for educational and entertainment purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues or pull requests to improve the game.

## 👨‍💻 Author

  Sanjarbek Otabekov Created as a modern web-based implementation of the classic Russian Checkers game.

---

**Enjoy the game! Challenge the AI and master the Flying Kings! 👑**