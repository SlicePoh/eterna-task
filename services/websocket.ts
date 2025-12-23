import { Token, PriceUpdate } from '@/types/token';
import { generatePriceUpdate } from '@/utils/mockData';

type MessageCallback = (update: PriceUpdate) => void;

/**
 * Mock WebSocket service for real-time price updates
 * Simulates WebSocket connection with price updates every 2-5 seconds
 */
export class MockWebSocketService {
  private callbacks: Set<MessageCallback> = new Set();
  private intervalId: NodeJS.Timeout | null = null;
  private tokens: Token[] = [];
  private isConnected = false;

  connect(tokens: Token[]) {
    if (this.isConnected) {
      return;
    }

    this.tokens = tokens;
    this.isConnected = true;

    // Send price updates every 2-5 seconds
    this.intervalId = setInterval(() => {
      this.sendRandomPriceUpdate();
    }, Math.random() * 3000 + 2000);
  }

  disconnect() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.isConnected = false;
    this.callbacks.clear();
  }

  subscribe(callback: MessageCallback) {
    this.callbacks.add(callback);
    return () => {
      this.callbacks.delete(callback);
    };
  }

  private sendRandomPriceUpdate() {
    if (this.tokens.length === 0) {
      return;
    }

    // Pick a random token to update
    const randomIndex = Math.floor(Math.random() * this.tokens.length);
    const token = this.tokens[randomIndex];
    const updatedToken = generatePriceUpdate(token);

    const priceUpdate: PriceUpdate = {
      tokenId: token.id,
      price: updatedToken.price,
      priceChange24h: updatedToken.priceChange24h,
      priceChangeDirection: updatedToken.priceChangeDirection,
      timestamp: Date.now(),
    };

    // Update the token in the array
    this.tokens[randomIndex] = updatedToken;

    // Notify all subscribers
    this.callbacks.forEach((callback) => callback(priceUpdate));
  }

  updateTokens(tokens: Token[]) {
    this.tokens = tokens;
  }
}

// Singleton instance
export const webSocketService = new MockWebSocketService();
