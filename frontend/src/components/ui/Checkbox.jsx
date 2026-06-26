import PropTypes from 'prop-types';
import clsx from 'clsx';

export default function Checkbox({
  id,
  label,
  checked = false,
  onChange,
  disabled = false,
  className,
}) {
  return (
    <div className={clsx('flex items-center gap-2', className)}>
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className={clsx(
          'h-4 w-4 rounded border border-border bg-background text-primary-600 transition-colors duration-fast',
          'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
          disabled && 'opacity-50 cursor-not-allowed',
        )}
      />
      <label
        htmlFor={id}
        className={clsx(
          'text-sm text-foreground select-none',
          disabled && 'opacity-50 cursor-not-allowed',
        )}
      >
        {label}
      </label>
    </div>
  );
}

Checkbox.propTypes = {
  id: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  checked: PropTypes.bool,
  onChange: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
  className: PropTypes.string,
};
