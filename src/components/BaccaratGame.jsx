import React, { useState } from 'react';
import Card from './Card';
import ChipSelector from './ChipSelector';
import BettingArea from './BettingArea';
import GameHistory from './GameHistory';
import Statistics from './Statistics';
import {
  createDeck,
  shuffleDeck,
  dealInitialCards,
  processThirdCards,
  getHandValue,
  determineWinner,
  calculatePayout,
} from '../utils/gameLogic';

const INITIAL_BALANCE = 1000;

const BaccaratGame = () => {
  // Game state
  const [balance, setBalance] = useState(INITIAL_BALANCE);
  const [deck, setDeck] = useState(() => shuffleDeck(createDeck()));
  const [playerHand, setPlayerHand] = useState([]);
  const [bankerHand, setBankerHand] = useState([]);
  const [selectedChip, setSelectedChip] = useState(null);
  const [bets, setBets] = useState({ player: 0, banker: 0, tie: 0 });
  const [gamePhase, setGamePhase] = useState('betting'); // betting, dealing, result
  const [winner, setWinner] = useState(null);
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState({
    playerWins: 0,
    bankerWins: 0,
    ties: 0,
    biggestWin: 0,
    currentStreak: 0,
  });
  const [lastWinAmount, setLastWinAmount] = useState(0);
  const [balanceAnimating, setBalanceAnimating] = useState(false);

  const handlePlaceBet = (betType) => {
    if (!selectedChip || gamePhase !== 'betting') return;
    if (balance < selectedChip) return;

    setBets((prev) => ({
      ...prev,
      [betType]: prev[betType] + selectedChip,
    }));
    setBalance((prev) => prev - selectedChip);
  };

  const handleClearBets = () => {
    const totalBets = bets.player + bets.banker + bets.tie;
    setBalance((prev) => prev + totalBets);
    setBets({ player: 0, banker: 0, tie: 0 });
  };

  const handleHalfBet = () => {
    const totalBets = bets.player + bets.banker + bets.tie;
    const halfBets = {
      player: Math.floor(bets.player / 2),
      banker: Math.floor(bets.banker / 2),
      tie: Math.floor(bets.tie / 2),
    };
    const halfTotal = halfBets.player + halfBets.banker + halfBets.tie;
    const returned = totalBets - halfTotal;
    
    setBalance((prev) => prev + returned);
    setBets(halfBets);
  };

  const handleDoubleBet = () => {
    const totalBets = bets.player + bets.banker + bets.tie;
    if (balance < totalBets) return;

    setBets((prev) => ({
      player: prev.player * 2,
      banker: prev.banker * 2,
      tie: prev.tie * 2,
    }));
    setBalance((prev) => prev - totalBets);
  };

  const handleDeal = () => {
    const totalBets = bets.player + bets.banker + bets.tie;
    if (totalBets === 0) {
      return;
    }

    setGamePhase('dealing');
    
    // Reset deck if running low
    let currentDeck = deck.length < 10 ? shuffleDeck(createDeck()) : [...deck];
    
    // Deal initial cards
    const { playerHand: newPlayerHand, bankerHand: newBankerHand, deck: deckAfterDeal } = 
      dealInitialCards(currentDeck);
    
    setPlayerHand(newPlayerHand);
    setBankerHand(newBankerHand);
    
    // Process third cards after a delay
    setTimeout(() => {
      const { playerHand: finalPlayerHand, bankerHand: finalBankerHand, deck: finalDeck } = 
        processThirdCards(newPlayerHand, newBankerHand, deckAfterDeal);
      
      setPlayerHand(finalPlayerHand);
      setBankerHand(finalBankerHand);
      setDeck(finalDeck);
      
      // Determine winner and calculate payouts
      const gameWinner = determineWinner(finalPlayerHand, finalBankerHand);
      setWinner(gameWinner);
      
      let totalWinnings = 0;
      
      // Calculate payouts for each bet
      Object.keys(bets).forEach((betType) => {
        if (bets[betType] > 0) {
          const payout = calculatePayout(betType, bets[betType], gameWinner);
          totalWinnings += payout;
        }
      });
      
      // Update balance
      const totalBetsAmount = bets.player + bets.banker + bets.tie;
      const netWin = totalWinnings;
      setBalanceAnimating(true);
      setBalance((prev) => prev + totalBetsAmount + netWin);
      setLastWinAmount(netWin);
      
      setTimeout(() => setBalanceAnimating(false), 400);
      
      // Update statistics
      updateStats(gameWinner, netWin);
      
      // Update history
      setHistory((prev) => [...prev, gameWinner]);
      
      setGamePhase('result');
    }, 1500);
  };

  const updateStats = (gameWinner, netWin) => {
    setStats((prev) => {
      const newStats = { ...prev };
      
      if (gameWinner === 'player') newStats.playerWins++;
      else if (gameWinner === 'banker') newStats.bankerWins++;
      else if (gameWinner === 'tie') newStats.ties++;
      
      if (netWin > newStats.biggestWin) {
        newStats.biggestWin = netWin;
      }
      
      // Update streak
      if (netWin > 0) {
        newStats.currentStreak = prev.currentStreak >= 0 ? prev.currentStreak + 1 : 1;
      } else if (netWin < 0) {
        newStats.currentStreak = prev.currentStreak <= 0 ? prev.currentStreak - 1 : -1;
      }
      
      return newStats;
    });
  };

  const handleNewRound = () => {
    setPlayerHand([]);
    setBankerHand([]);
    setBets({ player: 0, banker: 0, tie: 0 });
    setWinner(null);
    setGamePhase('betting');
    setLastWinAmount(0);
  };

  const getResultMessage = () => {
    if (!winner) return '';
    
    const winnerText = winner.charAt(0).toUpperCase() + winner.slice(1);
    if (lastWinAmount > 0) {
      return `${winnerText} wins! You won $${lastWinAmount.toFixed(2)}`;
    } else if (lastWinAmount < 0) {
      return `${winnerText} wins! You lost $${Math.abs(lastWinAmount).toFixed(2)}`;
    } else {
      return `${winnerText}! Push - Bets returned`;
    }
  };

  const isWinningHand = (handType) => {
    return gamePhase === 'result' && winner === handType;
  };

  const totalCurrentBets = bets.player + bets.banker + bets.tie;

  return (
    <div className="min-h-screen bg-gradient-to-br from-stake-bg-primary via-stake-bg-secondary to-stake-bg-primary">
      <div className="max-w-[2000px] mx-auto">
        {/* Header */}
        <header className="sticky top-0 z-50 glass-dark border-b border-stake-border-subtle px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            {/* Logo */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-gradient-gold tracking-wider">
              ♠ BACCARAT
            </h1>
            
            {/* Balance Display - Modern pill style */}
            <div className={`glass border-2 border-stake-accent-green/30 rounded-full px-4 sm:px-6 py-2 sm:py-3 shadow-glow-green transition-all duration-300 ${balanceAnimating ? 'animate-balance scale-110' : ''}`}>
              <div className="text-xs text-stake-text-secondary font-bold tracking-wider uppercase">
                Balance
              </div>
              <div className="text-xl sm:text-2xl md:text-3xl font-black text-stake-accent-green drop-shadow-lg font-mono">
                ${balance.toFixed(2)}
              </div>
            </div>
          </div>
          
          {totalCurrentBets > 0 && (
            <div className="text-center mt-2 text-sm sm:text-base text-stake-accent-gold font-semibold animate-fade-in">
              Current Bets: ${totalCurrentBets.toFixed(2)}
            </div>
          )}
        </header>

        {/* Main Game Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 p-4 sm:p-6">
          {/* Left Sidebar - Statistics */}
          <aside className="lg:col-span-3 order-2 lg:order-1">
            <Statistics stats={stats} />
          </aside>

          {/* Center - Game Table */}
          <main className="lg:col-span-6 space-y-4 sm:space-y-6 order-1 lg:order-2">
            {/* Banker Hand */}
            <section 
              className={`felt-modern rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 shadow-2xl transition-all duration-500 ${
                isWinningHand('banker') 
                  ? 'animate-winning border-stake-accent-gold shadow-glow-gold' 
                  : 'border-stake-accent-red/30'
              }`}
            >
              <h2 className="text-stake-accent-red text-2xl sm:text-3xl font-black mb-4 text-center tracking-wider drop-shadow-lg flex items-center justify-center gap-2">
                <span className="text-xl sm:text-2xl">🏦</span>
                BANKER
                {bankerHand.length > 0 && (
                  <span className="glass px-3 py-1 rounded-full text-lg sm:text-xl border border-stake-accent-red/30">
                    {getHandValue(bankerHand)}
                  </span>
                )}
              </h2>
              <div className="flex gap-2 sm:gap-4 justify-center min-h-[120px] sm:min-h-[150px] items-center flex-wrap">
                {bankerHand.map((card, index) => (
                  <Card key={index} card={card} dealIndex={index} />
                ))}
              </div>
            </section>

            {/* Result Display */}
            {gamePhase === 'result' && (
              <div 
                className="glass border-2 border-stake-accent-gold rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center shadow-glow-gold animate-pulse-slow animate-fade-in"
              >
                <h2 className="text-2xl sm:text-3xl font-black text-stake-accent-gold drop-shadow-lg">
                  {getResultMessage()}
                </h2>
              </div>
            )}

            {/* Player Hand */}
            <section 
              className={`felt-modern rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 shadow-2xl transition-all duration-500 ${
                isWinningHand('player') 
                  ? 'animate-winning border-stake-accent-gold shadow-glow-gold' 
                  : 'border-stake-accent-blue/30'
              }`}
            >
              <h2 className="text-stake-accent-blue text-2xl sm:text-3xl font-black mb-4 text-center tracking-wider drop-shadow-lg flex items-center justify-center gap-2">
                <span className="text-xl sm:text-2xl">👤</span>
                PLAYER
                {playerHand.length > 0 && (
                  <span className="glass px-3 py-1 rounded-full text-lg sm:text-xl border border-stake-accent-blue/30">
                    {getHandValue(playerHand)}
                  </span>
                )}
              </h2>
              <div className="flex gap-2 sm:gap-4 justify-center min-h-[120px] sm:min-h-[150px] items-center flex-wrap">
                {playerHand.map((card, index) => (
                  <Card key={index} card={card} dealIndex={index} />
                ))}
              </div>
            </section>

            {/* Betting Area */}
            <section>
              <BettingArea
                bets={bets}
                onPlaceBet={handlePlaceBet}
                selectedChip={selectedChip}
                disabled={gamePhase !== 'betting'}
              />
            </section>

            {/* Chip Selector */}
            <section className="glass-dark rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-stake-border-glass shadow-xl">
              <ChipSelector
                selectedChip={selectedChip}
                onSelectChip={setSelectedChip}
                balance={balance}
              />
            </section>

            {/* Action Buttons */}
            <section className="flex gap-3 sm:gap-4 justify-center flex-wrap">
              {gamePhase === 'betting' && (
                <>
                  {/* Quick bet buttons */}
                  {totalCurrentBets > 0 && (
                    <>
                      <button
                        onClick={handleHalfBet}
                        className="glass-dark border border-stake-border-glass text-stake-text-primary font-bold py-2 sm:py-3 px-4 sm:px-6 rounded-lg sm:rounded-xl shadow-xl transition-all duration-300 text-sm sm:text-base hover:scale-105 hover:border-stake-accent-purple/50 active:scale-95 hover-scale"
                      >
                        ½ HALF
                      </button>
                      <button
                        onClick={handleDoubleBet}
                        disabled={balance < totalCurrentBets}
                        className="glass-dark border border-stake-border-glass text-stake-text-primary font-bold py-2 sm:py-3 px-4 sm:px-6 rounded-lg sm:rounded-xl shadow-xl transition-all duration-300 text-sm sm:text-base hover:scale-105 hover:border-stake-accent-purple/50 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed hover-scale"
                      >
                        2× DOUBLE
                      </button>
                    </>
                  )}
                  
                  <button
                    onClick={handleDeal}
                    disabled={totalCurrentBets === 0}
                    className="bg-gradient-to-r from-stake-accent-green via-stake-accent-green-dark to-stake-accent-green disabled:from-gray-600 disabled:via-gray-700 disabled:to-gray-800 disabled:cursor-not-allowed text-white disabled:text-stake-text-muted font-black py-3 sm:py-4 px-8 sm:px-12 rounded-lg sm:rounded-xl shadow-2xl transition-all duration-300 text-lg sm:text-2xl border-2 border-stake-accent-green/50 disabled:border-gray-700 hover:scale-105 active:scale-95 hover-scale btn-ripple"
                    style={{
                      boxShadow: totalCurrentBets > 0 
                        ? '0 0 30px rgba(0, 231, 1, 0.5), 0 10px 30px rgba(0, 0, 0, 0.5)'
                        : '0 10px 20px rgba(0, 0, 0, 0.3)',
                    }}
                  >
                    🎴 DEAL
                  </button>
                  <button
                    onClick={handleClearBets}
                    disabled={totalCurrentBets === 0}
                    className="bg-gradient-to-r from-stake-accent-red via-red-600 to-stake-accent-red disabled:from-gray-600 disabled:via-gray-700 disabled:to-gray-800 disabled:cursor-not-allowed text-white font-black py-3 sm:py-4 px-6 sm:px-8 rounded-lg sm:rounded-xl shadow-2xl transition-all duration-300 text-lg sm:text-xl border-2 border-stake-accent-red/50 disabled:border-gray-700 hover:scale-105 active:scale-95 hover-scale btn-ripple"
                  >
                    🚫 CLEAR
                  </button>
                </>
              )}
              {gamePhase === 'result' && (
                <button
                  onClick={handleNewRound}
                  className="bg-gradient-to-r from-stake-accent-purple via-purple-600 to-stake-accent-pink text-white font-black py-3 sm:py-4 px-8 sm:px-12 rounded-lg sm:rounded-xl shadow-2xl transition-all duration-300 text-lg sm:text-2xl border-2 border-stake-accent-purple/50 hover:scale-105 active:scale-95 hover-scale btn-ripple"
                  style={{
                    boxShadow: '0 0 30px rgba(179, 102, 255, 0.4), 0 10px 30px rgba(0, 0, 0, 0.5)',
                  }}
                >
                  🔄 NEW ROUND
                </button>
              )}
              {gamePhase === 'dealing' && (
                <div className="text-stake-text-primary text-xl sm:text-2xl font-black animate-pulse flex items-center gap-3">
                  <span className="inline-block w-2 h-2 sm:w-3 sm:h-3 bg-stake-accent-green rounded-full animate-ping"></span>
                  Dealing cards...
                  <span className="inline-block w-2 h-2 sm:w-3 sm:h-3 bg-stake-accent-green rounded-full animate-ping"></span>
                </div>
              )}
            </section>
          </main>

          {/* Right Sidebar - History */}
          <aside className="lg:col-span-3 order-3">
            <GameHistory history={history} />
          </aside>
        </div>

        {/* Footer */}
        <footer className="text-center text-stake-text-muted text-xs sm:text-sm glass-dark rounded-lg p-3 sm:p-4 border-t border-stake-border-subtle mx-4 sm:mx-6 mb-4 sm:mb-6">
          <p className="font-semibold">💎 Player pays 1:1 | Banker pays 0.95:1 | Tie pays 8:1 💎</p>
        </footer>
      </div>
    </div>
  );
};

export default BaccaratGame;
