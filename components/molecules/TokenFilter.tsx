'use client';

import React, { memo } from 'react';
import { TokenStatus } from '@/types/token';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface TokenFilterProps {
  activeStatus: TokenStatus | 'all';
  onStatusChange: (status: TokenStatus | 'all') => void;
  className?: string;
}

const statuses: Array<{ value: TokenStatus | 'all'; label: string }> = [
  { value: 'all', label: 'All Tokens' },
  { value: 'new', label: 'New Pairs' },
  { value: 'final-stretch', label: 'Final Stretch' },
  { value: 'migrated', label: 'Migrated' },
];

const TokenFilter = memo(function TokenFilter({
  activeStatus,
  onStatusChange,
  className,
}: TokenFilterProps) {
  return (
    <div className={cn('flex gap-2 overflow-x-auto pb-2', className)}>
      {statuses.map((status) => (
        <Button
          key={status.value}
          variant={activeStatus === status.value ? 'default' : 'outline'}
          size="sm"
          onClick={() => onStatusChange(status.value)}
          className={cn(
            'whitespace-nowrap transition-all',
            activeStatus === status.value && 'shadow-md'
          )}
        >
          {status.label}
        </Button>
      ))}
    </div>
  );
});

TokenFilter.displayName = 'TokenFilter';

export default TokenFilter;
