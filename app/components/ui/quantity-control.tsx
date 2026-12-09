'use client';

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
  className = '',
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
    <div
      className={`qty ${className}`}
      role="group"
      aria-label="Quantity selector"
    >
      <button
        type="button"
        onClick={handleDecrement}
        disabled={disabled || internalValue <= min}
        aria-label="Decrease quantity"
      >
        <Minus size={13} strokeWidth={1.5} aria-hidden="true" />
      </button>

      <input
        type="number"
        min={min}
        max={max}
        value={internalValue}
        onChange={handleInputChange}
        disabled={disabled}
        aria-label="Quantity"
        className="qty__value"
        style={{ width: '2.25rem', border: 0, background: 'transparent', textAlign: 'center', fontVariantNumeric: 'tabular-nums', fontSize: 'var(--text-ui)', color: 'inherit', outline: 'none' }}
      />

      <button
        type="button"
        onClick={handleIncrement}
        disabled={disabled || internalValue >= max}
        aria-label="Increase quantity"
      >
        <Plus size={13} strokeWidth={1.5} aria-hidden="true" />
      </button>
    </div>
  );
}
