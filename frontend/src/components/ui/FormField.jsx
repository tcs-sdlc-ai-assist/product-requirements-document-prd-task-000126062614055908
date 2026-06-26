import PropTypes from 'prop-types';
import clsx from 'clsx';

export default function FormField({
  label,
  id,
  error,
  required = false,
  children,
  type = 'text',
  ...inputProps
}) {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
        {required && (
          <span className="ml-1 text-error" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {children ? (
        children
      ) : (
        <input
          id={id}
          type={type}
          aria-required={required || undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={errorId}
          className={clsx(
            'w-full border rounded bg-background text-foreground px-3 py-2 text-sm transition-colors duration-fast',
            'placeholder:text-foreground-muted',
            'focus:outline-none focus:ring-2 focus:ring-ring',
            error ? 'border-error' : 'border-border',
          )}
          {...inputProps}
        />
      )}

      {error && (
        <p id={errorId} role="alert" className="text-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
}

FormField.propTypes = {
  label: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  error: PropTypes.string,
  required: PropTypes.bool,
  children: PropTypes.node,
  type: PropTypes.string,
};
