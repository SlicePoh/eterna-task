import { Token, TokenStatus, PriceChange } from '@/types/token';

const tokenNames = [
  { name: 'PepeCoin', symbol: 'PEPE' },
  { name: 'DogWifHat', symbol: 'WIF' },
  { name: 'Bonk', symbol: 'BONK' },
  { name: 'Floki', symbol: 'FLOKI' },
  { name: 'ShibaInu', symbol: 'SHIB' },
  { name: 'BabyDoge', symbol: 'BABYDOGE' },
  { name: 'SafeMoon', symbol: 'SAFEMOON' },
  { name: 'ElonGate', symbol: 'ELONGATE' },
  { name: 'MoonShot', symbol: 'MOON' },
  { name: 'RocketFuel', symbol: 'ROCKET' },
  { name: 'DiamondHands', symbol: 'DIAMOND' },
  { name: 'ToTheMoon', symbol: 'TTM' },
  { name: 'GigaChad', symbol: 'GIGA' },
  { name: 'Wojak', symbol: 'WOJ' },
  { name: 'ApeToken', symbol: 'APE' },
];

const chains = ['Solana', 'Ethereum', 'BSC', 'Polygon'];

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFloat(min: number, max: number, decimals: number = 2): number {
  return Number.parseFloat((Math.random() * (max - min) + min).toFixed(decimals));
}

function randomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function generateContractAddress(): string {
  const chars = '0123456789abcdef';
  let address = '0x';
  for (let i = 0; i < 40; i++) {
    address += chars[Math.floor(Math.random() * chars.length)];
  }
  return address;
}

function generateToken(status: TokenStatus, index: number): Token {
  const tokenData = randomElement(tokenNames);
  const priceChange = randomFloat(-50, 100, 2);
  
  let priceChangeDirection: PriceChange = 'neutral';
  if (priceChange > 0) {
    priceChangeDirection = 'up';
  } else if (priceChange < 0) {
    priceChangeDirection = 'down';
  }

  const token: Token = {
    id: `token-${status}-${index}`,
    name: `${tokenData.name} ${index}`,
    symbol: tokenData.symbol,
    contractAddress: generateContractAddress(),
    price: randomFloat(0.000001, 1, 8),
    priceChange24h: priceChange,
    priceChangeDirection,
    volume24h: randomFloat(10000, 5000000, 0),
    marketCap: randomFloat(50000, 10000000, 0),
    holders: randomInt(100, 50000),
    liquidity: randomFloat(10000, 1000000, 0),
    status,
    createdAt: new Date(
      Date.now() - randomInt(0, 86400000 * 7)
    ).toISOString(),
    chain: randomElement(chains),
    isVerified: Math.random() > 0.7,
    logoUrl: `https://api.dicebear.com/7.x/identicon/svg?seed=${tokenData.symbol}${index}`,
    socialLinks: {
      twitter: Math.random() > 0.5 ? `https://twitter.com/${tokenData.symbol.toLowerCase()}` : undefined,
      telegram: Math.random() > 0.5 ? `https://t.me/${tokenData.symbol.toLowerCase()}` : undefined,
      website: Math.random() > 0.5 ? `https://${tokenData.symbol.toLowerCase()}.com` : undefined,
    },
  };

  if (status === 'final-stretch') {
    token.bondingCurveProgress = randomFloat(75, 99, 1);
  }

  if (status === 'migrated') {
    token.migrationDate = new Date(
      Date.now() - randomInt(0, 86400000 * 30)
    ).toISOString();
  }

  return token;
}

export function generateMockTokens(count: number = 50): Token[] {
  const tokens: Token[] = [];
  const statusDistribution: TokenStatus[] = ['new', 'final-stretch', 'migrated'];

  for (let i = 0; i < count; i++) {
    const status = statusDistribution[i % 3];
    tokens.push(generateToken(status, i));
  }

  return tokens;
}

export function generatePriceUpdate(token: Token): Token {
  const priceMultiplier = randomFloat(0.95, 1.05, 4);
  const newPrice = token.price * priceMultiplier;
  const priceChange = ((newPrice - token.price) / token.price) * 100;
  
  let priceChangeDirection: PriceChange = 'neutral';
  if (priceChange > 0) {
    priceChangeDirection = 'up';
  } else if (priceChange < 0) {
    priceChangeDirection = 'down';
  }

  return {
    ...token,
    price: newPrice,
    priceChange24h: priceChange,
    priceChangeDirection,
  };
}
