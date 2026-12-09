import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'campaign';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { className, variant = 'primary', size = 'md', loading, disabled, children, ...props },
    ref
  ) {
    const baseStyles = cn(
      'inline-flex items-center justify-center gap-1.5 rounded-full font-ui font-semibold uppercase tracking-[0.09em]',
      'transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
      'disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] hover:-translate-y-[1px]',
      disabled && 'pointer-events-none opacity-50',
      loading && 'cursor-wait',
      className
    );

    const variantStyles: Record<NonNullable<ButtonProps['variant']>, string> = {
      primary: 'bg-[#59376B] !text-[#FAF8F4] border border-[#59376B] hover:bg-[#452A54] hover:border-[#452A54] shadow-[0_6px_16px_rgba(89,55,107,0.16)]',
      secondary: 'bg-[#E8D9F4] !text-[#242126] border border-[#59376B]/20 hover:bg-[#DFC9F0]',
      outline: 'border border-[#242126]/30 bg-[#FAF8F4]/70 !text-[#242126] hover:bg-[#E8D9F4] hover:border-[#59376B]',
      ghost: 'bg-transparent !text-[#242126] hover:bg-[#E8D9F4]/60',
      destructive: 'bg-[#9B2C2C] !text-[#FAF8F4] border border-[#9B2C2C] hover:bg-[#7F2323]',
      campaign: 'bg-[#A83978] !text-[#FAF8F4] border border-[#A83978] hover:bg-[#8F2E64] shadow-[0_6px_18px_rgba(168,57,120,0.2)]',
    };

    const sizeStyles = {
      sm: 'min-h-[2.35rem] px-4 py-1.5 text-[0.6875rem]',
      md: 'min-h-[2.75rem] px-5.5 py-2.5 text-xs',
      lg: 'min-h-[3.25rem] px-7 py-3.5 text-xs',
    };

    return (
      <button
        className={cn(variantStyles[variant], sizeStyles[size], baseStyles)}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <span className="opacity-75">Loading...</span>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
