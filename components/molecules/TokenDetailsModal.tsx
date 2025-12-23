'use client';

import React, { memo } from 'react';
import { ExternalLink, Copy, CheckCircle2 } from 'lucide-react';
import { Token } from '@/types/token';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import TokenLogo from '@/components/atoms/TokenLogo';
import PriceDisplay from '@/components/atoms/PriceDisplay';
import Badge from '@/components/atoms/Badge';
import ProgressBar from '@/components/atoms/ProgressBar';
import {
  formatNumber,
  formatCurrency,
  formatRelativeTime,
  copyToClipboard,
} from '@/utils/format';

interface TokenDetailsModalProps {
  token: Token | null;
  open: boolean;
  onClose: () => void;
}

const TokenDetailsModal = memo(function TokenDetailsModal({
  token,
  open,
  onClose,
}: TokenDetailsModalProps) {
  const [copied, setCopied] = React.useState(false);

  if (!token) return null;

  const handleCopy = async () => {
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
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <TokenLogo src={token.logoUrl} alt={token.name} size="lg" />
              <div>
                <DialogTitle className="flex items-center gap-2">
                  {token.name}
                  {token.isVerified && (
                    <CheckCircle2 className="w-5 h-5 text-blue-500" />
                  )}
                </DialogTitle>
                <DialogDescription className="flex items-center gap-2 mt-1">
                  <span>{token.symbol}</span>
                  <Badge variant={statusBadgeVariant} className="capitalize">
                    {token.status.replace('-', ' ')}
                  </Badge>
                </DialogDescription>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Price Section */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-muted-foreground">Price</h3>
            <PriceDisplay
              price={token.price}
              priceChange={token.priceChange24h}
              changeDirection={token.priceChangeDirection}
              showChange
              className="text-2xl"
            />
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Market Cap</p>
              <p className="text-lg font-semibold">{formatCurrency(token.marketCap)}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Volume 24h</p>
              <p className="text-lg font-semibold">{formatCurrency(token.volume24h)}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Liquidity</p>
              <p className="text-lg font-semibold">{formatCurrency(token.liquidity)}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Holders</p>
              <p className="text-lg font-semibold">{formatNumber(token.holders, 0)}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Chain</p>
              <p className="text-lg font-semibold">{token.chain}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Created</p>
              <p className="text-lg font-semibold">{formatRelativeTime(token.createdAt)}</p>
            </div>
          </div>

          {/* Bonding Curve Progress */}
          {token.status === 'final-stretch' && token.bondingCurveProgress !== undefined && (
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-muted-foreground">
                Bonding Curve Progress
              </h3>
              <ProgressBar progress={token.bondingCurveProgress} color="orange" />
            </div>
          )}

          {/* Contract Address */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-muted-foreground">Contract Address</h3>
            <div className="flex items-center gap-2">
              <code className="flex-1 text-sm bg-muted p-3 rounded overflow-x-auto font-mono">
                {token.contractAddress}
              </code>
              <Button
                size="sm"
                variant="outline"
                onClick={handleCopy}
                className="shrink-0"
              >
                {copied ? (
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>

          {/* Social Links */}
          {(token.socialLinks?.twitter ||
            token.socialLinks?.telegram ||
            token.socialLinks?.website) && (
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-muted-foreground">Links</h3>
              <div className="flex gap-2 flex-wrap">
                {token.socialLinks.twitter && (
                  <Button
                    variant="outline"
                    size="sm"
                    asChild
                  >
                    <a
                      href={token.socialLinks.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      Twitter
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </Button>
                )}
                {token.socialLinks.telegram && (
                  <Button
                    variant="outline"
                    size="sm"
                    asChild
                  >
                    <a
                      href={token.socialLinks.telegram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      Telegram
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </Button>
                )}
                {token.socialLinks.website && (
                  <Button
                    variant="outline"
                    size="sm"
                    asChild
                  >
                    <a
                      href={token.socialLinks.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      Website
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
});

TokenDetailsModal.displayName = 'TokenDetailsModal';

export default TokenDetailsModal;
