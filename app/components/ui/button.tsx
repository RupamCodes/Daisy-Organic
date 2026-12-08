import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { className, variant = 'primary', size = 'md', loading, disabled, children, ...props },
    ref
  ) {
    const baseStyles = cn(
      'inline-flex items-center justify-center rounded-none',
      'font-ui text-sm font-medium',
      'transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
      'disabled:pointer-events-none disabled:opacity-50',
      disabled && 'pointer-events-none opacity-50',
      loading && 'cursor-wait',
      className
    );

    const variantStyles = {
      primary: 'bg-action-primary-bg text-action-primary-text hover:bg-action-primary-hover',
      secondary: 'bg-action-secondary-bg text-action-secondary-text hover:bg-action-secondary-hover border border-action-secondary-border',
      outline: 'border border-action-secondary-border bg-transparent text-action-secondary-text hover:bg-action-secondary-bg',
      ghost: 'hover:bg-action-secondary-bg hover:text-action-secondary-text',
      destructive: 'bg-status-error text-status-error-foreground hover:bg-status-error/90',
      campaign: 'bg-action-campaign-bg text-action-campaign-text hover:bg-action-campaign-hover',
    };

    const sizeStyles = {
      sm: 'h-7 px-3 text-xs',
      md: 'h-9 px-4 py-2',
      lg: 'h-11 px-8 text-base',
    };

    return (
      <button
        className={cn(variantStyles[variant], sizeStyles[size], baseStyles)}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <span className="opacity-70">Loading...</span>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };