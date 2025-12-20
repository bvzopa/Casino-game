# Baccarat Casino Game

A modern, fully-featured React application for playing Baccarat with a beautiful UI built using Tailwind CSS.

## Features

### Gameplay
- **Standard Baccarat Rules**: Proper implementation of all baccarat rules including third card drawing
- **Three Betting Options**: Player, Banker, and Tie bets
- **Realistic Card Values**: Aces = 1, 2-9 = face value, 10/J/Q/K = 0
- **Automatic Third Card Rules**: Game automatically handles complex third card drawing scenarios

### Betting System
- **Multiple Chip Denominations**: $5, $10, $25, $50, and $100 chips
- **Visual Chip Selection**: Click chips to select betting amounts
- **Three Betting Areas**: Place bets on Player, Banker, or Tie
- **Clear Bets Function**: Reset all bets before dealing

### Balance & Payouts
- **Starting Balance**: $1,000
- **Real-time Updates**: Balance updates immediately after each round
- **Proper Payouts**:
  - Player bet: 1:1
  - Banker bet: 0.95:1 (5% commission)
  - Tie bet: 8:1

### Game Tracking
- **Game History**: Visual display of last 20 rounds with color-coded results
  - Blue (P) = Player win
  - Red (B) = Banker win
  - Green (T) = Tie
- **Comprehensive Statistics**:
  - Total games played
  - Win percentages for Player, Banker, and Tie
  - Biggest win amount
  - Current win/loss streak

### UI/UX
- **Modern Casino Theme**: Professional green felt table design
- **Responsive Layout**: Works seamlessly on desktop and mobile devices
- **Card Display**: Beautiful playing cards with suit symbols (♠ ♣ ♥ ♦)
- **Smooth Animations**: Card dealing animations and transitions
- **Clear Visual Feedback**: Different game states (betting, dealing, result)
- **Intuitive Controls**: Easy-to-use buttons and betting interface

## Setup Instructions

### Prerequisites
- Node.js 18+ and npm installed on your system

### Installation

1. Clone the repository:
```bash
git clone https://github.com/bvzopa/Casino-game.git
cd Casino-game
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

To create a production build:
```bash
npm run build
```

To preview the production build:
```bash
npm run preview
```

## How to Play

### Game Flow

1. **Select a Chip**: Click on a chip denomination ($5, $10, $25, $50, or $100) to select your betting amount
2. **Place Your Bets**: Click on the betting areas (PLAYER, BANKER, or TIE) to place chips
   - You can place bets on multiple areas
   - Click multiple times to add more chips to a betting area
3. **Deal Cards**: Click the "DEAL" button to start the round
4. **Watch the Cards**: The game automatically deals 2 cards to Player and Banker
5. **Third Card Rules**: The game automatically applies third card drawing rules
6. **See Results**: The winner is displayed with your winnings or losses
7. **New Round**: Click "NEW ROUND" to start again

### Betting Strategy Tips

- **Banker Bet**: Statistically has a slightly better chance of winning (hence the 5% commission)
- **Player Bet**: Standard 1:1 payout with no commission
- **Tie Bet**: High risk, high reward with 8:1 payout but lower probability

### Game Rules

#### Card Values
- Ace = 1 point
- 2-9 = Face value
- 10, Jack, Queen, King = 0 points

#### Hand Values
- Only the last digit of the total counts (e.g., 15 = 5 points)
- Hand value range: 0-9

#### Natural Win
- If either Player or Banker has 8 or 9 on the first two cards, no third cards are drawn

#### Third Card Rules
- **Player**: Draws if total is 0-5, stands on 6-7
- **Banker**: Complex rules based on own total and Player's third card (automatically handled)

## Technology Stack

- **React 19**: Latest React with hooks for state management
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework for styling
- **JavaScript**: Game logic and component implementation

## Project Structure

```
Casino-game/
├── src/
│   ├── components/
│   │   ├── BaccaratGame.jsx    # Main game component
│   │   ├── Card.jsx             # Card display component
│   │   ├── ChipSelector.jsx     # Chip selection component
│   │   ├── BettingArea.jsx      # Betting interface
│   │   ├── GameHistory.jsx      # Game results history
│   │   └── Statistics.jsx       # Game statistics display
│   ├── utils/
│   │   └── gameLogic.js         # Baccarat game rules and logic
│   ├── App.jsx                  # Root component
│   ├── main.jsx                 # Application entry point
│   └── index.css                # Global styles with Tailwind
├── public/                      # Static assets
├── index.html                   # HTML template
├── package.json                 # Dependencies and scripts
├── tailwind.config.js           # Tailwind configuration
└── vite.config.js              # Vite configuration
```

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
