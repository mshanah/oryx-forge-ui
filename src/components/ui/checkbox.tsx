import * as React from 'react';
import { cn } from '@/lib/utils';

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(({ className, label, id, ...props }, ref) => (
  <div className="flex items-center gap-2">
    <input
      type="checkbox"
      id={id}
      className={cn('h-4 w-4 rounded border-[var(--border)] bg-transparent text-[var(--primary)] focus:ring-[var(--ring)]', className)}
      ref={ref}
      {...props}
    />
    {label && <label htmlFor={id} className="text-sm text-[var(--foreground)]">{label}</label>}
  </div>
));
Checkbox.displayName = 'Checkbox';

export { Checkbox };
