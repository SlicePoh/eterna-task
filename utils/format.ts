/**
 * Format a number as currency with appropriate decimals
 */
export function formatCurrency(value: number, decimals: number = 2): string {
  if (value === 0) return '$0.00';
  
  if (value < 0.000001) {
    return `$${value.toExponential(2)}`;
  }
  
  if (value < 0.01) {
    return `$${value.toFixed(6)}`;
  }
  
  if (value < 1) {
    return `$${value.toFixed(4)}`;
  }
  
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(2)}M`;
  }
  
  if (value >= 1000) {
    return `$${(value / 1000).toFixed(2)}K`;
  }
  
  return `$${value.toFixed(decimals)}`;
}

/**
 * Format a large number with K/M/B suffixes
 */
export function formatNumber(value: number, decimals: number = 2): string {
  if (value === 0) return '0';
  
  if (value >= 1000000000) {
    return `${(value / 1000000000).toFixed(decimals)}B`;
  }
  
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(decimals)}M`;
  }
  
  if (value >= 1000) {
    return `${(value / 1000).toFixed(decimals)}K`;
  }
  
  return value.toFixed(decimals);
}

/**
 * Format percentage change
 */
export function formatPercentage(value: number, decimals: number = 2): string {
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(decimals)}%`;
}

/**
 * Format contract address (shorten)
 */
export function formatAddress(address: string, startChars: number = 6, endChars: number = 4): string {
  if (address.length <= startChars + endChars) {
    return address;
  }
  return `${address.slice(0, startChars)}...${address.slice(-endChars)}`;
}

/**
 * Format relative time (e.g., "2 hours ago")
 */
export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffSec < 60) {
    return `${diffSec}s ago`;
  }
  if (diffMin < 60) {
    return `${diffMin}m ago`;
  }
  if (diffHour < 24) {
    return `${diffHour}h ago`;
  }
  if (diffDay < 30) {
    return `${diffDay}d ago`;
  }
  
  return date.toLocaleDateString();
}

/**
 * Copy text to clipboard
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
}
