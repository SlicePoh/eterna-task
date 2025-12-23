'use client';

import React, { memo, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PriceChange } from '@/types/token';
import { formatCurrency } from '@/utils/format';
import { cn } from '@/lib/utils';

interface PriceDisplayProps {
  price: number;
  priceChange?: number;
  changeDirection?: PriceChange;
  className?: string;
  showChange?: boolean;
  animate?: boolean;
}

const PriceDisplay = memo(function PriceDisplay({
  price,
  priceChange,
  changeDirection = 'neutral',
  className,
  showChange = false,
  animate = true,
}: PriceDisplayProps) {
  const [prevPrice, setPrevPrice] = useState(price);
  const [flashColor, setFlashColor] = useState<string | null>(null);

  useEffect(() => {
    if (animate && price !== prevPrice) {
      // Trigger flash animation
      let color: string | null = null;
      if (price > prevPrice) {
        color = '#22c55e';
      } else if (price < prevPrice) {
        color = '#ef4444';
      }
      
      setFlashColor(color);
      
      const timer = setTimeout(() => {
        setFlashColor(null);
        setPrevPrice(price);
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [price, prevPrice, animate]);

  const changeColorClass = {
    up: 'text-green-500',
    down: 'text-red-500',
    neutral: 'text-gray-500',
  }[changeDirection];

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <motion.span
        className="font-semibold tabular-nums"
        animate={{
          color: flashColor || undefined,
        }}
        transition={{ duration: 0.3 }}
      >
        {formatCurrency(price)}
      </motion.span>
      {showChange && priceChange !== undefined && (
        <span className={cn('text-sm tabular-nums', changeColorClass)}>
          {priceChange > 0 && '+'}
          {priceChange.toFixed(2)}%
        </span>
      )}
    </div>
  );
});

PriceDisplay.displayName = 'PriceDisplay';

export default PriceDisplay;
