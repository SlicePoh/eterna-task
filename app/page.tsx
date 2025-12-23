'use client';

import React, { useState, useEffect } from 'react';
import { useAppDispatch } from '@/hooks/redux';
import { useTokens } from '@/hooks/useTokens';
import { setTokens, setLoading, setError } from '@/store/tokensSlice';
import { TokenStatus, TokenFilters } from '@/types/token';
import TokenTable from '@/components/organisms/TokenTable';
import TokenFilter from '@/components/molecules/TokenFilter';
import ErrorBoundary from '@/components/organisms/ErrorBoundary';

export default function Home() {
  const dispatch = useAppDispatch();
  const { data: tokens, isLoading, error, refetch } = useTokens();
  const [activeStatus, setActiveStatus] = useState<TokenStatus | 'all'>('all');

  // Update Redux store when tokens change
  useEffect(() => {
    if (tokens) {
      dispatch(setTokens(tokens));
      dispatch(setLoading(false));
    }
  }, [tokens, dispatch]);

  useEffect(() => {
    dispatch(setLoading(isLoading));
  }, [isLoading, dispatch]);

  useEffect(() => {
    if (error) {
      dispatch(setError(error.message));
    }
  }, [error, dispatch]);

  // Build filters based on active status
  const filters: TokenFilters = React.useMemo(() => {
    if (activeStatus === 'all') {
      return {};
    }
    return { status: [activeStatus] };
  }, [activeStatus]);

  const handleRefresh = async () => {
    await refetch();
  };

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-500 mb-4">Error Loading Data</h1>
          <p className="text-muted-foreground mb-4">{error.message}</p>
          <button
            onClick={handleRefresh}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b sticky top-0 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 z-10">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Token Discovery
                </h1>
                <p className="text-sm text-muted-foreground mt-1">
                  Real-time token trading analytics
                </p>
              </div>
            </div>
            <TokenFilter activeStatus={activeStatus} onStatusChange={setActiveStatus} />
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          <TokenTable
            tokens={tokens || []}
            isLoading={isLoading}
            filters={filters}
            onRefresh={handleRefresh}
          />
        </main>

        {/* Footer */}
        <footer className="border-t mt-16">
          <div className="container mx-auto px-4 py-8 text-center text-sm text-muted-foreground">
            <p>Built with Next.js 14, TypeScript, Tailwind CSS, Redux Toolkit, and React Query</p>
            <p className="mt-2">Real-time updates powered by mock WebSocket service</p>
          </div>
        </footer>
      </div>
    </ErrorBoundary>
  );
}
