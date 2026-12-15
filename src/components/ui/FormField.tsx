import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import { AlertCircle } from 'lucide-react';

interface BaseFormFieldProps {
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  containerClassName?: string;
}

export type FormFieldProps = BaseFormFieldProps &
  (
    | ({ multiline?: false } & InputHTMLAttributes<HTMLInputElement>)
    | ({ multiline: true; rows?: number } & TextareaHTMLAttributes<HTMLTextAreaElement>)
  );

export const FormField = forwardRef<
  HTMLInputElement | HTMLTextAreaElement,
  FormFieldProps
>((props, ref) => {
  const {
    label,
    error,
    hint,
    required = false,
    containerClassName = '',
    id,
    className = '',
    multiline = false,
    ...rest
  } = props;

  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;

  const describedBy = [
    error ? errorId : null,
    hint && !error ? hintId : null,
  ]
    .filter(Boolean)
    .join(' ') || undefined;

  const baseControlClasses = [
    'w-full rounded-[10px] border bg-white px-3.5 py-2.5 text-sm text-[var(--am-text-title)]',
    'placeholder:text-[var(--am-text-secondary)]/65 transition-colors duration-150',
    'focus:outline-none focus:ring-2',
    'disabled:bg-[#F4F8F6] disabled:text-[var(--am-text-secondary)] disabled:cursor-not-allowed',
    error
      ? 'border-[var(--am-warning-text)] bg-[var(--am-warning-bg)]/35 focus:border-[var(--am-warning-text)] focus:ring-[var(--am-warning-text)]/15'
      : 'border-[var(--am-border)] focus:border-[var(--am-primary)] focus:ring-[var(--am-primary)]/15',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={['flex flex-col gap-1.5', containerClassName].filter(Boolean).join(' ')}>
      <label
        htmlFor={fieldId}
        className="text-sm font-medium text-[var(--am-text-title)]"
      >
        {label}
        {required && (
          <span className="ml-1 text-[var(--am-warning-text)]" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {multiline ? (
        <textarea
          ref={ref as React.Ref<HTMLTextAreaElement>}
          id={fieldId}
          rows={(props as { rows?: number }).rows ?? 3}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          required={required}
          className={baseControlClasses}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          ref={ref as React.Ref<HTMLInputElement>}
          id={fieldId}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          required={required}
          className={['min-h-[42px]', baseControlClasses].join(' ')}
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}

      {error ? (
        <p
          id={errorId}
          role="alert"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--am-warning-text)]"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : (
        hint && (
          <p id={hintId} className="text-xs text-[var(--am-text-secondary)]">
            {hint}
          </p>
        )
      )}
    </div>
  );
});

FormField.displayName = 'FormField';
