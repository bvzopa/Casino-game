import React, { useState, useEffect } from 'react';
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
  const [deck, setDeck] = useState([]);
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

  // Initialize deck on mount
  useEffect(() => {
    resetDeck();
  }, []);

  const resetDeck = () => {
    const newDeck = shuffleDeck(createDeck());
    setDeck(newDeck);
  };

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
      setBalance((prev) => prev + totalBetsAmount + netWin);
      setLastWinAmount(netWin);
      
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

  const totalCurrentBets = bets.player + bets.banker + bets.tie;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-gray-900 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-5xl font-bold text-yellow-400 mb-2 drop-shadow-lg">Baccarat</h1>
          <div className="text-2xl text-white font-semibold">
            Balance: <span className="text-yellow-400">${balance.toFixed(2)}</span>
          </div>
          {totalCurrentBets > 0 && (
            <div className="text-lg text-gray-300">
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
            <div className="bg-gray-800 bg-opacity-50 rounded-lg p-6">
              <h2 className="text-red-400 text-2xl font-bold mb-4 text-center">
                BANKER {bankerHand.length > 0 && `- ${getHandValue(bankerHand)}`}
              </h2>
              <div className="flex gap-3 justify-center min-h-[100px] items-center">
                {bankerHand.map((card, index) => (
                  <Card key={index} card={card} />
                ))}
              </div>
            </div>

            {/* Result Display */}
            {gamePhase === 'result' && (
              <div className="bg-yellow-500 rounded-lg p-4 text-center">
                <h2 className="text-2xl font-bold text-gray-900">{getResultMessage()}</h2>
              </div>
            )}

            {/* Player Hand */}
            <div className="bg-gray-800 bg-opacity-50 rounded-lg p-6">
              <h2 className="text-blue-400 text-2xl font-bold mb-4 text-center">
                PLAYER {playerHand.length > 0 && `- ${getHandValue(playerHand)}`}
              </h2>
              <div className="flex gap-3 justify-center min-h-[100px] items-center">
                {playerHand.map((card, index) => (
                  <Card key={index} card={card} />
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
            <div className="bg-gray-800 bg-opacity-50 rounded-lg p-4">
              <ChipSelector
                selectedChip={selectedChip}
                onSelectChip={setSelectedChip}
                balance={balance}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 justify-center">
              {gamePhase === 'betting' && (
                <>
                  <button
                    onClick={handleDeal}
                    disabled={totalCurrentBets === 0}
                    className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-all duration-200 text-xl"
                  >
                    DEAL
                  </button>
                  <button
                    onClick={handleClearBets}
                    disabled={totalCurrentBets === 0}
                    className="bg-red-600 hover:bg-red-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-all duration-200 text-xl"
                  >
                    CLEAR BETS
                  </button>
                </>
              )}
              {gamePhase === 'result' && (
                <button
                  onClick={handleNewRound}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-all duration-200 text-xl"
                >
                  NEW ROUND
                </button>
              )}
              {gamePhase === 'dealing' && (
                <div className="text-white text-xl font-semibold animate-pulse">
                  Dealing cards...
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
        <div className="text-center text-gray-400 text-sm">
          <p>Player pays 1:1 | Banker pays 0.95:1 | Tie pays 8:1</p>
        </div>
      </div>
    </div>
  );
};

export default BaccaratGame;
