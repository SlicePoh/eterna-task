/**
 * Token types for the trading table
 */

export type TokenStatus = 'new' | 'final-stretch' | 'migrated';

export type PriceChange = 'up' | 'down' | 'neutral';

export interface Token {
  id: string;
  name: string;
  symbol: string;
  contractAddress: string;
  price: number;
  priceChange24h: number;
  priceChangeDirection: PriceChange;
  volume24h: number;
  marketCap: number;
  holders: number;
  liquidity: number;
  status: TokenStatus;
  createdAt: string;
  bondingCurveProgress?: number; // 0-100 for Final Stretch tokens
  migrationDate?: string; // For migrated tokens
  chain: string;
  logoUrl?: string;
  isVerified: boolean;
  socialLinks?: {
    twitter?: string;
    telegram?: string;
    website?: string;
  };
}

export interface TokenFilters {
  status?: TokenStatus[];
  minMarketCap?: number;
  maxMarketCap?: number;
  minVolume?: number;
  maxVolume?: number;
  minHolders?: number;
  chain?: string[];
  verifiedOnly?: boolean;
}

export interface TokenSortConfig {
  field: keyof Token;
  direction: 'asc' | 'desc';
}

export interface PriceUpdate {
  tokenId: string;
  price: number;
  priceChange24h: number;
  priceChangeDirection: PriceChange;
  timestamp: number;
}
