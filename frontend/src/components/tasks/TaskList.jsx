import PropTypes from 'prop-types';
import TaskItem from './TaskItem';
import Skeleton from '../ui/Skeleton';
import EmptyState from '../ui/EmptyState';
import Alert from '../ui/Alert';

function TaskListSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      {Array.from({ length: 4 }, (_, i) => (
        <div
          key={i}
          className="flex items-center gap-3 rounded-md border border-border bg-surface px-4 py-3"
        >
          <Skeleton variant="rect" width={16} height={16} />
          <div className="flex-1 space-y-2">
            <Skeleton variant="text" width="60%" height={16} />
            <Skeleton variant="text" width="30%" height={12} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function TaskList({ tasks = [], loading = false, error, onToggle, onEdit, onDelete }) {
  if (loading) {
    return <TaskListSkeleton />;
  }

  if (error) {
    return (
      <Alert variant="error">
        {typeof error === 'string' ? error : 'Failed to load tasks. Please try again.'}
      </Alert>
    );
  }

  if (!tasks.length) {
    return (
      <EmptyState
        icon={
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="text-foreground-muted"
          >
            <path d="M9 11l3 3L22 4" />
            <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
          </svg>
        }
        title="No tasks yet"
        description="Add your first task using the input above."
      />
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

TaskList.propTypes = {
  tasks: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      completed: PropTypes.bool.isRequired,
    }),
  ),
  loading: PropTypes.bool,
  error: PropTypes.string,
  onToggle: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};
