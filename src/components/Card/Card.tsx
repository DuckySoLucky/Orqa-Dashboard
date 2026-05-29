import { ReactNode } from 'react';
import { cn } from '../../utils/cn';
import './Card.css';

interface CardProps {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  headerAction?: ReactNode;
  footer?: ReactNode;
  danger?: boolean;
}

export const Card = ({
  title,
  subtitle,
  children,
  className,
  headerAction,
  footer,
  danger = false,
}: CardProps) => {
  return (
    <div className={cn('card', danger && 'card--danger', className)}>
      {(title || subtitle || headerAction) && (
        <div className="card__header">
          <div className="card__header-text">
            {title && <h3 className="card__title">{title}</h3>}
            {subtitle && <p className="card__subtitle">{subtitle}</p>}
          </div>
          {headerAction && <div className="card__header-action">{headerAction}</div>}
        </div>
      )}
      <div className="card__body">{children}</div>
      {footer && <div className="card__footer">{footer}</div>}
    </div>
  );
};
