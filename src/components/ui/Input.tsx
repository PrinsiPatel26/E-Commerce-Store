import React, { forwardRef } from 'react';
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', label, error, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
    return (
      <div className="w-100">
        {label &&
        <label htmlFor={inputId} className="form-label">
            {label}
          </label>
        }
        <input
          id={inputId}
          ref={ref}
          className={`form-control ${error ? 'is-invalid' : ''} ${className}`}
          {...props} />
        
        {error && <div className="invalid-feedback">{error}</div>}
      </div>);

  }
);
Input.displayName = 'Input';