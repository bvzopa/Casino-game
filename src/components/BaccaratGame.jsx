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

  const handleDeal = () => {
    const totalBets = bets.player + bets.banker + bets.tie;
    if (totalBets === 0) {
      alert('Please place a bet first!');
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
      
      setTimeout(() => setBalanceAnimating(false), 300);
      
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
    <div className="min-h-screen bg-gradient-to-br from-[#0d3d2c] via-[#1a5f3f] to-[#0d3d2c] p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 
            className="text-6xl md:text-7xl font-black mb-4 drop-shadow-2xl tracking-wider"
            style={{
              fontFamily: "'Playfair Display', serif",
              background: 'linear-gradient(to bottom, #ffd700 0%, #ffb700 50%, #d4af37 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: '0 0 30px rgba(255, 215, 0, 0.5)',
            }}
          >
            ♠ BACCARAT ♦
          </h1>
          
          {/* Balance Display - Casino Chip Style */}
          <div className="inline-block bg-gradient-to-br from-yellow-500 via-yellow-600 to-yellow-700 rounded-full px-8 py-4 shadow-2xl border-4 border-yellow-400">
            <div className={`text-sm font-bold text-gray-900 tracking-widest ${balanceAnimating ? 'animate-balance' : ''}`}>
              BALANCE
            </div>
            <div className={`text-4xl font-black text-gray-900 drop-shadow-md ${balanceAnimating ? 'animate-balance' : ''}`}>
              ${balance.toFixed(2)}
            </div>
          </div>
          
          {totalCurrentBets > 0 && (
            <div className="text-xl text-yellow-300 mt-3 font-semibold">
              Current Bets: ${totalCurrentBets.toFixed(2)}
            </div>
          )}
        </div>

        {/* Main Game Area */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
          {/* Left Sidebar - Statistics */}
          <div className="lg:col-span-1">
            <Statistics stats={stats} />
          </div>

          {/* Center - Game Table */}
          <div className="lg:col-span-2 space-y-6">
            {/* Banker Hand */}
            <div 
              className={`bg-gradient-to-br from-gray-800/80 via-gray-900/80 to-gray-800/80 rounded-2xl p-6 border-2 border-gray-700/50 shadow-2xl felt-texture transition-all duration-500 ${
                isWinningHand('banker') ? 'animate-winning border-yellow-400' : ''
              }`}
            >
              <h2 className="text-red-400 text-3xl font-black mb-4 text-center tracking-wider drop-shadow-lg">
                🏦 BANKER {bankerHand.length > 0 && `- ${getHandValue(bankerHand)}`}
              </h2>
              <div className="flex gap-4 justify-center min-h-[120px] items-center">
                {bankerHand.map((card, index) => (
                  <Card key={index} card={card} dealIndex={index} />
                ))}
              </div>
            </div>

            {/* Result Display */}
            {gamePhase === 'result' && (
              <div 
                className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 rounded-2xl p-6 text-center shadow-2xl border-4 border-yellow-300 animate-pulse-slow"
                style={{
                  boxShadow: '0 0 40px rgba(255, 215, 0, 0.6), 0 10px 30px rgba(0, 0, 0, 0.5)',
                }}
              >
                <h2 className="text-3xl font-black text-gray-900 drop-shadow-md">
                  {getResultMessage()}
                </h2>
              </div>
            )}

            {/* Player Hand */}
            <div 
              className={`bg-gradient-to-br from-gray-800/80 via-gray-900/80 to-gray-800/80 rounded-2xl p-6 border-2 border-gray-700/50 shadow-2xl felt-texture transition-all duration-500 ${
                isWinningHand('player') ? 'animate-winning border-yellow-400' : ''
              }`}
            >
              <h2 className="text-blue-400 text-3xl font-black mb-4 text-center tracking-wider drop-shadow-lg">
                👤 PLAYER {playerHand.length > 0 && `- ${getHandValue(playerHand)}`}
              </h2>
              <div className="flex gap-4 justify-center min-h-[120px] items-center">
                {playerHand.map((card, index) => (
                  <Card key={index} card={card} dealIndex={index} />
                ))}
              </div>
            </div>

            {/* Betting Area */}
            <BettingArea
              bets={bets}
              onPlaceBet={handlePlaceBet}
              selectedChip={selectedChip}
              disabled={gamePhase !== 'betting'}
            />

            {/* Chip Selector */}
            <div className="bg-gradient-to-br from-gray-800/80 via-gray-900/80 to-gray-800/80 rounded-2xl p-6 border-2 border-gray-700/50 shadow-2xl">
              <ChipSelector
                selectedChip={selectedChip}
                onSelectChip={setSelectedChip}
                balance={balance}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 justify-center flex-wrap">
              {gamePhase === 'betting' && (
                <>
                  <button
                    onClick={handleDeal}
                    disabled={totalCurrentBets === 0}
                    className="bg-gradient-to-br from-yellow-500 via-yellow-600 to-yellow-700 hover:from-yellow-400 hover:via-yellow-500 hover:to-yellow-600 disabled:from-gray-600 disabled:via-gray-700 disabled:to-gray-800 disabled:cursor-not-allowed text-gray-900 disabled:text-gray-400 font-black py-4 px-12 rounded-xl shadow-2xl transition-all duration-300 text-2xl border-4 border-yellow-400 disabled:border-gray-700 hover:scale-105 active:scale-95"
                    style={{
                      boxShadow: totalCurrentBets > 0 
                        ? '0 0 30px rgba(255, 215, 0, 0.5), 0 10px 30px rgba(0, 0, 0, 0.5)'
                        : '0 10px 20px rgba(0, 0, 0, 0.3)',
                    }}
                  >
                    🎴 DEAL
                  </button>
                  <button
                    onClick={handleClearBets}
                    disabled={totalCurrentBets === 0}
                    className="bg-gradient-to-br from-red-600 via-red-700 to-red-800 hover:from-red-500 hover:via-red-600 hover:to-red-700 disabled:from-gray-600 disabled:via-gray-700 disabled:to-gray-800 disabled:cursor-not-allowed text-white font-black py-4 px-12 rounded-xl shadow-2xl transition-all duration-300 text-2xl border-4 border-red-500 disabled:border-gray-700 hover:scale-105 active:scale-95"
                  >
                    🚫 CLEAR BETS
                  </button>
                </>
              )}
              {gamePhase === 'result' && (
                <button
                  onClick={handleNewRound}
                  className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 hover:from-blue-500 hover:via-blue-600 hover:to-blue-700 text-white font-black py-4 px-12 rounded-xl shadow-2xl transition-all duration-300 text-2xl border-4 border-blue-500 hover:scale-105 active:scale-95"
                  style={{
                    boxShadow: '0 0 30px rgba(74, 144, 226, 0.4), 0 10px 30px rgba(0, 0, 0, 0.5)',
                  }}
                >
                  🔄 NEW ROUND
                </button>
              )}
              {gamePhase === 'dealing' && (
                <div className="text-white text-2xl font-black animate-pulse flex items-center gap-3">
                  <span className="inline-block w-3 h-3 bg-yellow-400 rounded-full animate-ping"></span>
                  Dealing cards...
                  <span className="inline-block w-3 h-3 bg-yellow-400 rounded-full animate-ping"></span>
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar - History */}
          <div className="lg:col-span-1">
            <GameHistory history={history} />
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-gray-400 text-sm bg-gray-900/50 rounded-lg p-4 border border-gray-700/50">
          <p className="font-semibold">💎 Player pays 1:1 | Banker pays 0.95:1 | Tie pays 8:1 💎</p>
        </div>
      </div>
    </div>
  );
};

export default BaccaratGame;
