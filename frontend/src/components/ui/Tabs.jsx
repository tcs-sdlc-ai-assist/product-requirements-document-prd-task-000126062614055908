import { useRef, useCallback } from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';

export default function Tabs({ tabs = [], activeTab, onChange, className }) {
  const tabRefs = useRef([]);

  const handleKeyDown = useCallback(
    (e, index) => {
      let nextIndex = -1;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextIndex = (index + 1) % tabs.length;
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (e.key === 'Home') {
        e.preventDefault();
        nextIndex = 0;
      } else if (e.key === 'End') {
        e.preventDefault();
        nextIndex = tabs.length - 1;
      }

      if (nextIndex >= 0) {
        onChange(tabs[nextIndex].id);
        if (tabRefs.current[nextIndex]) {
          tabRefs.current[nextIndex].focus();
        }
      }
    },
    [tabs, onChange],
  );

  return (
    <div
      role="tablist"
      className={clsx('flex border-b border-border', className)}
    >
      {tabs.map((tab, index) => {
        const isActive = tab.id === activeTab;

        return (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[index] = el;
            }}
            role="tab"
            type="button"
            id={`tab-${tab.id}`}
            aria-selected={isActive}
            aria-controls={`tabpanel-${tab.id}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={clsx(
              'px-4 py-2 text-sm font-medium transition-colors duration-fast -mb-px',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset',
              isActive
                ? 'border-b-2 border-primary-600 text-primary-600'
                : 'text-foreground-muted hover:text-foreground hover:border-b-2 hover:border-border',
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

Tabs.propTypes = {
  tabs: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    }),
  ).isRequired,
  activeTab: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  className: PropTypes.string,
};
