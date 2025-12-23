'use client';

import React, { memo } from 'react';
import { Copy, ExternalLink, CheckCircle2 } from 'lucide-react';
import { Token } from '@/types/token';
import { TableCell, TableRow } from '@/components/ui/table';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import TokenLogo from '@/components/atoms/TokenLogo';
import PriceDisplay from '@/components/atoms/PriceDisplay';
import Badge from '@/components/atoms/Badge';
import ProgressBar from '@/components/atoms/ProgressBar';
import { formatNumber, formatAddress, formatRelativeTime, copyToClipboard } from '@/utils/format';
import { cn } from '@/lib/utils';

interface TokenRowProps {
  token: Token;
  onClick?: (token: Token) => void;
}

const TokenRow = memo(function TokenRow({ token, onClick }: TokenRowProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopyAddress = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const success = await copyToClipboard(token.contractAddress);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const statusBadgeVariant = {
    new: 'success' as const,
    'final-stretch': 'warning' as const,
    migrated: 'info' as const,
  }[token.status];

  return (
    <TableRow
      className="cursor-pointer hover:bg-muted/50 transition-colors"
      onClick={() => onClick?.(token)}
    >
      {/* Token Info */}
      <TableCell className="font-medium">
        <div className="flex items-center gap-3">
          <TokenLogo src={token.logoUrl} alt={token.name} size="md" />
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-semibold truncate">{token.name}</span>
              {token.isVerified && (
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Verified Token</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              )}
            </div>
            <span className="text-sm text-muted-foreground">{token.symbol}</span>
          </div>
        </div>
      </TableCell>

      {/* Price */}
      <TableCell>
        <PriceDisplay
          price={token.price}
          priceChange={token.priceChange24h}
          changeDirection={token.priceChangeDirection}
          showChange
          animate
        />
      </TableCell>

      {/* Market Cap */}
      <TableCell>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <span className="tabular-nums">{formatNumber(token.marketCap)}</span>
            </TooltipTrigger>
            <TooltipContent>
              <p>${token.marketCap.toLocaleString()}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </TableCell>

      {/* Volume 24h */}
      <TableCell>
        <span className="tabular-nums">{formatNumber(token.volume24h)}</span>
      </TableCell>

      {/* Holders */}
      <TableCell>
        <span className="tabular-nums">{formatNumber(token.holders, 0)}</span>
      </TableCell>

      {/* Status & Progress */}
      <TableCell>
        <div className="flex flex-col gap-2">
          <Badge variant={statusBadgeVariant} className="w-fit capitalize">
            {token.status.replace('-', ' ')}
          </Badge>
          {token.status === 'final-stretch' && token.bondingCurveProgress !== undefined && (
            <ProgressBar
              progress={token.bondingCurveProgress}
              showLabel={false}
              color="orange"
              className="w-24"
            />
          )}
        </div>
      </TableCell>

      {/* Contract Address */}
      <TableCell>
        <Popover>
          <PopoverTrigger asChild>
            <button
              className={cn(
                'flex items-center gap-2 text-sm hover:text-primary transition-colors',
                'font-mono'
              )}
              onClick={(e) => e.stopPropagation()}
            >
              {formatAddress(token.contractAddress)}
              <ExternalLink className="w-3 h-3" />
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <div className="space-y-2">
              <h4 className="font-semibold">Contract Address</h4>
              <div className="flex items-center gap-2">
                <code className="flex-1 text-xs bg-muted p-2 rounded overflow-x-auto">
                  {token.contractAddress}
                </code>
                <button
                  onClick={handleCopyAddress}
                  className="p-2 hover:bg-muted rounded transition-colors shrink-0"
                >
                  {copied ? (
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
              <div className="flex gap-2 pt-2">
                {token.socialLinks?.twitter && (
                  <a
                    href={token.socialLinks.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-blue-500 hover:underline"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Twitter
                  </a>
                )}
                {token.socialLinks?.telegram && (
                  <a
                    href={token.socialLinks.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-blue-500 hover:underline"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Telegram
                  </a>
                )}
                {token.socialLinks?.website && (
                  <a
                    href={token.socialLinks.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-blue-500 hover:underline"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Website
                  </a>
                )}
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </TableCell>

      {/* Age */}
      <TableCell className="text-sm text-muted-foreground">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger>
              {formatRelativeTime(token.createdAt)}
            </TooltipTrigger>
            <TooltipContent>
              <p>{new Date(token.createdAt).toLocaleString()}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </TableCell>
    </TableRow>
  );
});

TokenRow.displayName = 'TokenRow';

export default TokenRow;
