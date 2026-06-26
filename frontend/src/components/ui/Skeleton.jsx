import PropTypes from 'prop-types';
import clsx from 'clsx';

const variantMap = {
  text: 'h-4 rounded',
  circle: 'rounded-full',
  rect: 'rounded-md',
};

export default function Skeleton({ variant = 'text', width, height, className }) {
  return (
    <div
      className={clsx(
        'bg-neutral-200 dark:bg-neutral-700 animate-pulse',
        variantMap[variant] || variantMap.text,
        className,
      )}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
}

Skeleton.propTypes = {
  variant: PropTypes.oneOf(['text', 'circle', 'rect']),
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  className: PropTypes.string,
};
