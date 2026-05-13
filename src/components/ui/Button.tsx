import React, { forwardRef } from 'react';
import { Loader2 } from 'lucide-react';
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  fullWidth?: boolean;
}
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
  {
    className = '',
    variant = 'primary',
    size = 'md',
    isLoading,
    fullWidth,
    children,
    disabled,
    ...props
  },
  ref) =>
  {
    const variantClasses = {
      primary: 'btn-dark',
      secondary: 'btn-accent',
      outline: 'btn-outline-custom',
      ghost: 'btn-ghost'
    };
    const sizeClasses = {
      sm: 'btn-sm',
      md: '',
      lg: 'btn-lg'
    };
    const classes = `btn ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidth ? 'w-100' : ''} d-inline-flex align-items-center justify-content-center ${className}`;
    return (
      <button
        ref={ref}
        className={classes}
        disabled={disabled || isLoading}
        {...props}>
        
        {isLoading &&
        <Loader2
          className="me-2 spinner-border spinner-border-sm"
          role="status"
          aria-hidden="true" />

        }
        {children}
      </button>);

  }
);
Button.displayName = 'Button';