import PropTypes from 'prop-types';
import clsx from 'clsx';

const variantMap = {
  default: 'bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300',
  success: 'bg-success-light text-success dark:bg-green-900/30 dark:text-green-400',
  warning: 'bg-warning-light text-warning dark:bg-yellow-900/30 dark:text-yellow-400',
  error: 'bg-error-light text-error dark:bg-red-900/30 dark:text-red-400',
  info: 'bg-info-light text-info dark:bg-blue-900/30 dark:text-blue-400',
};

export default function StatusBadge({ variant = 'default', children, className }) {
  return (
    <span
      role="status"
      className={clsx(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        variantMap[variant] || variantMap.default,
        className,
      )}
    >
      {children}
    </span>
  );
}

StatusBadge.propTypes = {
  variant: PropTypes.oneOf(['default', 'success', 'warning', 'error', 'info']),
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};
