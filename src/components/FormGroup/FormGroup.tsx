import { ReactNode } from 'react';
import { cn } from '../../utils/cn';
import './FormGroup.css';

interface FormGroupProps {
  label?: string;
  error?: string;
  children: ReactNode;
  className?: string;
  required?: boolean;
}

export const FormGroup = ({ label, error, children, className, required }: FormGroupProps) => {
  return (
    <div className={cn('form-group', className)}>
      {label && (
        <div className="form-group__header">
          <label className="form-label">
            {label}
            {required && (
              <span className="required-dot" title="Required">
                *
              </span>
            )}
          </label>
        </div>
      )}
      <div className="form-group__content">{children}</div>
      {error && (
        <span className="form-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
};
