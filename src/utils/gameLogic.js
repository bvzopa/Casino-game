// Game logic utilities for Baccarat

const SUITS = ['♠', '♣', '♥', '♦'];
const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

/**
 * Creates a standard deck of 52 cards
 */
export const createDeck = () => {
  const deck = [];
  for (const suit of SUITS) {
    for (const rank of RANKS) {
      deck.push({ suit, rank });
    }
  }
  return deck;
};

/**
 * Shuffles the deck using Fisher-Yates algorithm
 */
export const shuffleDeck = (deck) => {
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

/**
 * Gets the value of a card in Baccarat
 * Aces = 1, 2-9 = face value, 10/J/Q/K = 0
 */
export const getCardValue = (card) => {
  if (card.rank === 'A') return 1;
  if (['10', 'J', 'Q', 'K'].includes(card.rank)) return 0;
  return parseInt(card.rank);
};

/**
 * Calculates the total value of a hand (modulo 10)
 */
export const getHandValue = (hand) => {
  const total = hand.reduce((sum, card) => sum + getCardValue(card), 0);
  return total % 10;
};

/**
 * Determines if Player should draw a third card
 * Player draws if total is 0-5, stands on 6-7
 */
export const shouldPlayerDrawThird = (playerHand) => {
  const value = getHandValue(playerHand);
  return value <= 5;
};

/**
 * Determines if Banker should draw a third card based on complex rules
 */
export const shouldBankerDrawThird = (bankerHand, playerHand, playerThirdCard) => {
  const bankerValue = getHandValue(bankerHand);
  
  // If player didn't draw, banker draws on 0-5
  if (!playerThirdCard) {
    return bankerValue <= 5;
  }
  
  const playerThirdValue = getCardValue(playerThirdCard);
  
  // Complex banker rules based on player's third card
  if (bankerValue <= 2) return true;
  if (bankerValue === 3) return playerThirdValue !== 8;
  if (bankerValue === 4) return [2, 3, 4, 5, 6, 7].includes(playerThirdValue);
  if (bankerValue === 5) return [4, 5, 6, 7].includes(playerThirdValue);
  if (bankerValue === 6) return [6, 7].includes(playerThirdValue);
  
  return false;
};

/**
 * Determines the winner of a round
 * Returns 'player', 'banker', or 'tie'
 */
export const determineWinner = (playerHand, bankerHand) => {
  const playerValue = getHandValue(playerHand);
  const bankerValue = getHandValue(bankerHand);
  
  if (playerValue > bankerValue) return 'player';
  if (bankerValue > playerValue) return 'banker';
  return 'tie';
};

/**
 * Calculates payout based on bet type and amount
 * Player: 1:1, Banker: 0.95:1 (5% commission), Tie: 8:1
 */
export const calculatePayout = (betType, betAmount, winner) => {
  if (winner === 'tie') {
    if (betType === 'tie') {
      return betAmount * 8; // 8:1 payout
    }
    // Push on tie for player/banker bets (return bet)
    return betType === 'player' || betType === 'banker' ? 0 : -betAmount;
  }
  
  if (betType === winner) {
    if (betType === 'banker') {
      return betAmount * 0.95; // 0.95:1 payout (5% commission)
    }
    return betAmount; // 1:1 payout for player
  }
  
  return -betAmount; // Lose bet
};

/**
 * Deals initial cards (2 to player, 2 to banker)
 */
export const dealInitialCards = (deck) => {
  const newDeck = [...deck];
  const playerHand = [newDeck.pop(), newDeck.pop()];
  const bankerHand = [newDeck.pop(), newDeck.pop()];
  
  return { playerHand, bankerHand, deck: newDeck };
};

/**
 * Processes third card drawing based on Baccarat rules
 */
export const processThirdCards = (playerHand, bankerHand, deck) => {
  let newPlayerHand = [...playerHand];
  let newBankerHand = [...bankerHand];
  let newDeck = [...deck];
  let playerThirdCard = null;
  
  const playerValue = getHandValue(playerHand);
  const bankerValue = getHandValue(bankerHand);
  
  // Natural win (8 or 9) - no third cards
  if (playerValue >= 8 || bankerValue >= 8) {
    return { playerHand: newPlayerHand, bankerHand: newBankerHand, deck: newDeck };
  }
  
  // Player draws third card if needed
  if (shouldPlayerDrawThird(newPlayerHand)) {
    playerThirdCard = newDeck.pop();
    newPlayerHand.push(playerThirdCard);
  }
  
  // Banker draws third card based on rules
  if (shouldBankerDrawThird(newBankerHand, newPlayerHand, playerThirdCard)) {
    newBankerHand.push(newDeck.pop());
  }
  
  return { playerHand: newPlayerHand, bankerHand: newBankerHand, deck: newDeck };
};
