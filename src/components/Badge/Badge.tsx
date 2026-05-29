import React, { ElementType } from 'react';
import { cn } from '../../utils/cn';
import './Badge.css';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'admin' | 'editor' | 'viewer' | 'active' | 'inactive';
  className?: string;
  showDot?: boolean;
  icon?: ElementType;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'viewer',
  className,
  showDot = false,
  icon: Icon,
}) => {
  return (
    <span className={cn('badge', `badge-${variant}`, className)}>
      {Icon && <Icon size={12} className="badge-icon" />}
      {showDot && !Icon && <span className="badge-dot" />}
      {children}
    </span>
  );
};
