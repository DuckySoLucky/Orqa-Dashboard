import { ButtonHTMLAttributes, ReactNode, ElementType } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';
import './Button.css';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'outline-danger' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  loadingText?: string;
  icon?: ElementType;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children?: ReactNode;
}

export const Button = ({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  loadingText,
  icon: Icon,
  leftIcon,
  rightIcon,
  children,
  className,
  disabled,
  ...props
}: ButtonProps) => {
  const isIconOnly = Icon && !children;

  return (
    <button
      className={cn(
        'btn',
        `btn--${variant}`,
        `btn--${size}`,
        isIconOnly && 'btn--icon-only',
        isLoading && 'btn--loading',
        className,
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 size={size === 'sm' ? 14 : 16} className="spinner" />
          {loadingText && <span className="btn__text">{loadingText}</span>}
        </>
      ) : (
        <>
          {leftIcon && <span className="btn__icon btn__icon--left">{leftIcon}</span>}
          {Icon && (
            <Icon
              size={size === 'sm' ? 14 : 16}
              className={cn(children ? 'btn__icon--left' : undefined)}
            />
          )}
          {children && <span className="btn__text">{children}</span>}
          {rightIcon && <span className="btn__icon btn__icon--right">{rightIcon}</span>}
        </>
      )}
    </button>
  );
};
