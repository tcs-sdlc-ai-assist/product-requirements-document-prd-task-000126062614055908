import PropTypes from 'prop-types';
import clsx from 'clsx';

export default function Card({ children, className, ...rest }) {
  return (
    <div
      className={clsx('border border-border bg-surface rounded-md p-6', className)}
      {...rest}
    >
      {children}
    </div>
  );
}

Card.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
};
