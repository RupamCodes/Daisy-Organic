'use client';

import { Button } from './button';
import { Minus, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';

interface QuantityControlProps {
  value: number;
  min?: number;
  max?: number;
  onValueChange: (value: number) => void;
  disabled?: boolean;
  className?: string;
}

export function QuantityControl({
  value,
  min = 1,
  max = 100,
  onValueChange,
  disabled = false,
  className,
}: QuantityControlProps) {
  const [internalValue, setInternalValue] = useState(value);

  useEffect(() => {
    setInternalValue(value);
  }, [value]);

  const handleDecrement = () => {
    if (internalValue > min && !disabled) {
      const newValue = internalValue - 1;
      setInternalValue(newValue);
      onValueChange(newValue);
    }
  };

  const handleIncrement = () => {
    if (internalValue < max && !disabled) {
      const newValue = internalValue + 1;
      setInternalValue(newValue);
      onValueChange(newValue);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseInt(e.target.value, 10);
    if (!isNaN(newValue) && newValue >= min && newValue <= max) {
      setInternalValue(newValue);
      onValueChange(newValue);
    } else if (isNaN(newValue)) {
      setInternalValue(min);
      onValueChange(min);
    }
  };

  return (
    <div className={`flex items-center gap-2 ${className}`} role="group" aria-label="Quantity selector">
      <button
        type="button"
        className="flex h-8 w-8 items-center justify-center rounded-none border border-border-subtle text-editorial-ink hover:bg-botanical-sage disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-deep-orchid"
        onClick={handleDecrement}
        disabled={disabled || internalValue <= min}
        aria-label="Decrease quantity"
      >
        <Minus className="h-4 w-4" />
      </button>

      <input
        type="number"
        min={min}
        max={max}
        value={internalValue}
        onChange={handleInputChange}
        disabled={disabled}
        className="flex h-8 w-12 items-center justify-center rounded-none border border-border-subtle text-editorial-ink text-center font-ui text-sm disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-deep-orchid"
        aria-label="Quantity"
      />

      <button
        type="button"
        className="flex h-8 w-8 items-center justify-center rounded-none border border-border-subtle text-editorial-ink hover:bg-botanical-sage disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-deep-orchid"
        onClick={handleIncrement}
        disabled={disabled || internalValue >= max}
        aria-label="Increase quantity"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}