import PropTypes from 'prop-types';
import clsx from 'clsx';

export default function Footer({ className }) {
  const year = new Date().getFullYear();

  return (
    <footer
      className={clsx(
        'border-t border-border px-4 py-4 text-center text-sm text-foreground-muted',
        className,
      )}
    >
      <p>&copy; {year} Task Manager. All rights reserved.</p>
    </footer>
  );
}

Footer.propTypes = {
  className: PropTypes.string,
};
