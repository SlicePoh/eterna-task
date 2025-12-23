'use client';

import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown, RefreshCw } from 'lucide-react';
import { Token, TokenFilters } from '@/types/token';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { setSelectedToken, setSortConfig, updateTokenPrice } from '@/store/tokensSlice';
import { webSocketService } from '@/services/websocket';
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import TokenRow from '@/components/molecules/TokenRow';
import TableSkeleton from '@/components/molecules/TableSkeleton';
import TokenDetailsModal from '@/components/molecules/TokenDetailsModal';
import { cn } from '@/lib/utils';

interface TokenTableProps {
  tokens: Token[];
  isLoading?: boolean;
  filters?: TokenFilters;
  onRefresh?: () => void;
  className?: string;
}

const TokenTable = memo(function TokenTable({
  tokens,
  isLoading = false,
  filters,
  onRefresh,
  className,
}: TokenTableProps) {
  const dispatch = useAppDispatch();
  const { sortConfig, selectedToken } = useAppSelector((state) => state.tokens);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Filter tokens based on filters
  const filteredTokens = useMemo(() => {
    let result = [...tokens];

    if (filters?.status && filters.status.length > 0) {
      result = result.filter((token) => filters.status?.includes(token.status));
    }

    if (filters?.minMarketCap !== undefined) {
      result = result.filter((token) => token.marketCap >= filters.minMarketCap!);
    }

    if (filters?.maxMarketCap !== undefined) {
      result = result.filter((token) => token.marketCap <= filters.maxMarketCap!);
    }

    if (filters?.minVolume !== undefined) {
      result = result.filter((token) => token.volume24h >= filters.minVolume!);
    }

    if (filters?.chain && filters.chain.length > 0) {
      result = result.filter((token) => filters.chain?.includes(token.chain));
    }

    if (filters?.verifiedOnly) {
      result = result.filter((token) => token.isVerified);
    }

    return result;
  }, [tokens, filters]);

  // Sort tokens
  const sortedTokens = useMemo(() => {
    const result = [...filteredTokens];
    
    result.sort((a, b) => {
      const aValue = a[sortConfig.field];
      const bValue = b[sortConfig.field];

      if (aValue === undefined || aValue === null) return 1;
      if (bValue === undefined || bValue === null) return -1;

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortConfig.direction === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
      }

      return 0;
    });

    return result;
  }, [filteredTokens, sortConfig]);

  // Handle sorting
  const handleSort = useCallback(
    (field: keyof Token) => {
      dispatch(
        setSortConfig({
          field,
          direction:
            sortConfig.field === field && sortConfig.direction === 'asc' ? 'desc' : 'asc',
        })
      );
    },
    [dispatch, sortConfig]
  );

  // Handle token click
  const handleTokenClick = useCallback(
    (token: Token) => {
      dispatch(setSelectedToken(token));
    },
    [dispatch]
  );

  // Handle modal close
  const handleCloseModal = useCallback(() => {
    dispatch(setSelectedToken(null));
  }, [dispatch]);

  // Handle refresh
  const handleRefresh = useCallback(() => {
    if (onRefresh) {
      setIsRefreshing(true);
      Promise.resolve(onRefresh()).then(() => {
        setTimeout(() => setIsRefreshing(false), 500);
      });
    }
  }, [onRefresh]);

  // Setup WebSocket for real-time updates
  useEffect(() => {
    if (tokens.length > 0) {
      webSocketService.connect(tokens);

      const unsubscribe = webSocketService.subscribe((priceUpdate) => {
        dispatch(updateTokenPrice(priceUpdate));
      });

      return () => {
        unsubscribe();
        webSocketService.disconnect();
      };
    }
  }, [tokens, dispatch]);

  // Render sort icon
  const renderSortIcon = (field: keyof Token) => {
    if (sortConfig.field !== field) {
      return <ArrowUpDown className="ml-2 h-4 w-4" />;
    }
    return sortConfig.direction === 'asc' ? (
      <ArrowUp className="ml-2 h-4 w-4" />
    ) : (
      <ArrowDown className="ml-2 h-4 w-4" />
    );
  };

  return (
    <>
      <div className={cn('w-full space-y-4', className)}>
        {/* Header with Refresh Button */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold">
              {filters?.status?.length === 1
                ? `${filters.status[0].replace('-', ' ')} Tokens`
                : 'All Tokens'}
            </h2>
            <span className="text-sm text-muted-foreground">
              {sortedTokens.length} tokens
            </span>
          </div>
          {onRefresh && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="gap-2"
            >
              <RefreshCw className={cn('h-4 w-4', isRefreshing && 'animate-spin')} />
              Refresh
            </Button>
          )}
        </div>

        {/* Table */}
        <div className="rounded-md border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>
                  <button
                    onClick={() => handleSort('name')}
                    className="flex items-center hover:text-foreground transition-colors font-semibold"
                  >
                    Token
                    {renderSortIcon('name')}
                  </button>
                </TableHead>
                <TableHead>
                  <button
                    onClick={() => handleSort('price')}
                    className="flex items-center hover:text-foreground transition-colors font-semibold"
                  >
                    Price
                    {renderSortIcon('price')}
                  </button>
                </TableHead>
                <TableHead>
                  <button
                    onClick={() => handleSort('marketCap')}
                    className="flex items-center hover:text-foreground transition-colors font-semibold"
                  >
                    Market Cap
                    {renderSortIcon('marketCap')}
                  </button>
                </TableHead>
                <TableHead>
                  <button
                    onClick={() => handleSort('volume24h')}
                    className="flex items-center hover:text-foreground transition-colors font-semibold"
                  >
                    Volume 24h
                    {renderSortIcon('volume24h')}
                  </button>
                </TableHead>
                <TableHead>
                  <button
                    onClick={() => handleSort('holders')}
                    className="flex items-center hover:text-foreground transition-colors font-semibold"
                  >
                    Holders
                    {renderSortIcon('holders')}
                  </button>
                </TableHead>
                <TableHead>
                  <button
                    onClick={() => handleSort('status')}
                    className="flex items-center hover:text-foreground transition-colors font-semibold"
                  >
                    Status
                    {renderSortIcon('status')}
                  </button>
                </TableHead>
                <TableHead>Contract</TableHead>
                <TableHead>
                  <button
                    onClick={() => handleSort('createdAt')}
                    className="flex items-center hover:text-foreground transition-colors font-semibold"
                  >
                    Age
                    {renderSortIcon('createdAt')}
                  </button>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableSkeleton rows={10} columns={8} />
              ) : (
                <>
                  {sortedTokens.length === 0 ? (
                    <TableRow>
                      <td colSpan={8} className="h-24 text-center">
                        <p className="text-muted-foreground">No tokens found</p>
                      </td>
                    </TableRow>
                  ) : (
                    sortedTokens.map((token) => (
                      <TokenRow key={token.id} token={token} onClick={handleTokenClick} />
                    ))
                  )}
                </>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Token Details Modal */}
      <TokenDetailsModal
        token={selectedToken}
        open={!!selectedToken}
        onClose={handleCloseModal}
      />
    </>
  );
});

TokenTable.displayName = 'TokenTable';

export default TokenTable;
