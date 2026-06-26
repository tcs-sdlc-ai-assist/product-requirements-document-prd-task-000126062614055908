import { useState } from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';
import StatusBadge from '../ui/StatusBadge';
import ConfirmDialog from '../ui/ConfirmDialog';

const priorityVariantMap = {
  high: 'error',
  medium: 'warning',
  low: 'info',
};

function formatDueDate(dateStr) {
  if (!dateStr) return null;
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return null;
  }
}

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleToggle = () => {
    onToggle(task.id);
  };

  const handleEdit = () => {
    onEdit(task);
  };

  const handleDeleteClick = () => {
    setConfirmOpen(true);
  };

  const handleDeleteConfirm = () => {
    onDelete(task.id);
  };

  const formattedDue = formatDueDate(task.dueDate);

  return (
    <div
      className={clsx(
        'flex items-center gap-3 rounded-md border border-border bg-surface px-4 py-3 transition-colors duration-fast',
        'hover:bg-surface-raised',
      )}
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={handleToggle}
        className={clsx(
          'h-4 w-4 shrink-0 rounded border border-border bg-background text-primary-600 transition-colors duration-fast',
          'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
        )}
        aria-label={`Mark "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
      />

      <div className="flex-1 min-w-0">
        <span
          className={clsx(
            'text-sm font-medium text-foreground',
            task.completed && 'line-through text-foreground-muted',
          )}
        >
          {task.title}
        </span>

        <div className="flex flex-wrap items-center gap-2 mt-0.5">
          {task.priority && (
            <StatusBadge variant={priorityVariantMap[task.priority] || 'default'}>
              {task.priority}
            </StatusBadge>
          )}

          {formattedDue && (
            <span className="text-xs text-foreground-muted">{formattedDue}</span>
          )}

          {task.listTitle && (
            <span className="text-xs text-foreground-muted">
              {task.listTitle}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <button
          type="button"
          onClick={handleEdit}
          className="rounded p-1.5 text-foreground-muted hover:text-foreground hover:bg-surface-raised transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={`Edit "${task.title}"`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
        </button>

        <button
          type="button"
          onClick={handleDeleteClick}
          className="rounded p-1.5 text-foreground-muted hover:text-error hover:bg-surface-raised transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={`Delete "${task.title}"`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
            <line x1="10" y1="11" x2="10" y2="17" />
            <line x1="14" y1="11" x2="14" y2="17" />
          </svg>
        </button>
      </div>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Task"
        message={`Are you sure you want to delete "${task.title}"? This action cannot be undone.`}
        confirmLabel="Delete"
        variant="danger"
      />
    </div>
  );
}

TaskItem.propTypes = {
  task: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    notes: PropTypes.string,
    dueDate: PropTypes.string,
    priority: PropTypes.oneOf(['low', 'medium', 'high']),
    completed: PropTypes.bool.isRequired,
    listId: PropTypes.string,
    listTitle: PropTypes.string,
  }).isRequired,
  onToggle: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};
