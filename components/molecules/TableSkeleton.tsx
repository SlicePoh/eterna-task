'use client';

import React, { memo } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { TableCell, TableRow } from '@/components/ui/table';

interface TableSkeletonProps {
  rows?: number;
  columns?: number;
}

const TableSkeleton = memo(function TableSkeleton({
  rows = 5,
  columns = 8,
}: TableSkeletonProps) {
  const rowKeys = React.useMemo(() => Array.from({ length: rows }, (_, i) => `skeleton-row-${Date.now()}-${i}`), [rows]);
  
  return (
    <>
      {rowKeys.map((rowKey, rowIndex) => (
        <TableRow key={rowKey}>
          {Array.from({ length: columns }).map((_, colIndex) => (
            <TableCell key={`skeleton-cell-${rowKey}-${colIndex}`}>
              <div className="flex items-center gap-2">
                {colIndex === 0 && (
                  <Skeleton className="w-8 h-8 rounded-full" />
                )}
                <Skeleton className="h-4 w-full max-w-30" />
              </div>
            </TableCell>
          ))}
        </TableRow>
      ))}
    </>
  );
});

TableSkeleton.displayName = 'TableSkeleton';

export default TableSkeleton;
