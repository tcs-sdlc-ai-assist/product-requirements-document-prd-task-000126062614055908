import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import api from '../services/api';
import Card from '../components/ui/Card';
import Skeleton from '../components/ui/Skeleton';
import Alert from '../components/ui/Alert';
import StatusBadge from '../components/ui/StatusBadge';

/** Thin-stroke stat icons (24×24, 1.5 stroke, currentColor). */
const statIcons = {
  totalTasks: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
    </svg>
  ),
  completed: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  pending: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  totalLists: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 6h13" />
      <path d="M8 12h13" />
      <path d="M8 18h13" />
      <path d="M3 6h.01" />
      <path d="M3 12h.01" />
      <path d="M3 18h.01" />
    </svg>
  ),
};

function formatDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function statusVariant(completed) {
  return completed ? 'success' : 'warning';
}

function statusLabel(completed) {
  return completed ? 'Completed' : 'Pending';
}

function StatCard({ icon, label, value }) {
  return (
    <Card className="flex items-center gap-4">
      <div className="shrink-0 text-foreground-muted">{icon}</div>
      <div>
        <p className="text-2xl font-semibold text-foreground">{value}</p>
        <p className="text-sm text-foreground-muted">{label}</p>
      </div>
    </Card>
  );
}

StatCard.propTypes = {
  icon: PropTypes.node.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.number.isRequired,
};

function StatCardSkeleton() {
  return (
    <div className="border border-border bg-surface rounded-md p-6 flex items-center gap-4">
      <Skeleton variant="rect" width="24px" height="24px" />
      <div className="space-y-2 flex-1">
        <Skeleton variant="text" width="48px" height="28px" />
        <Skeleton variant="text" width="80px" height="16px" />
      </div>
    </div>
  );
}

function TaskRowSkeleton() {
  return (
    <div className="flex items-center justify-between py-3 border-b border-border last:border-b-0">
      <div className="space-y-1.5 flex-1">
        <Skeleton variant="text" width="60%" height="16px" />
        <Skeleton variant="text" width="30%" height="12px" />
      </div>
      <Skeleton variant="rect" width="72px" height="22px" className="rounded-full" />
    </div>
  );
}

export default function DashboardPage() {
  const [tasks, setTasks] = useState([]);
  const [lists, setLists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      setLoading(true);
      setError(null);
      try {
        const [tasksRes, listsRes] = await Promise.all([
          api.get('/api/tasks'),
          api.get('/api/lists'),
        ]);
        if (!cancelled) {
          setTasks(Array.isArray(tasksRes.data) ? tasksRes.data : []);
          setLists(Array.isArray(listsRes.data) ? listsRes.data : []);
        }
      } catch (err) {
        if (!cancelled) {
          const message =
            err.response?.data?.error || 'Failed to load dashboard data. Please try again.';
          setError(message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchData();
    return () => {
      cancelled = true;
    };
  }, []);

  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = tasks.length - completedCount;

  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  // Loading state
  if (loading) {
    return (
      <div className="space-y-8">
        <Skeleton variant="text" width="160px" height="28px" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <StatCardSkeleton key={i} />
          ))}
        </div>

        <div className="space-y-2">
          <Skeleton variant="text" width="120px" height="20px" />
          <div className="border border-border bg-surface rounded-md p-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <TaskRowSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="space-y-6">
        <h1 className="text-xl font-semibold text-foreground">Dashboard</h1>
        <Alert variant="error">{error}</Alert>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h1 className="text-xl font-semibold text-foreground">Dashboard</h1>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={statIcons.totalTasks}
          label="Total Tasks"
          value={tasks.length}
        />
        <StatCard
          icon={statIcons.completed}
          label="Completed"
          value={completedCount}
        />
        <StatCard
          icon={statIcons.pending}
          label="Pending"
          value={pendingCount}
        />
        <StatCard
          icon={statIcons.totalLists}
          label="Total Lists"
          value={lists.length}
        />
      </div>

      {/* Recent tasks */}
      <div className="space-y-3">
        <h2 className="text-base font-medium text-foreground">Recent Tasks</h2>

        {recentTasks.length === 0 ? (
          <p className="text-sm text-foreground-muted py-4">
            No tasks yet. Create your first task to get started.
          </p>
        ) : (
          <Card className="divide-y divide-border p-0">
            {recentTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between px-6 py-4"
              >
                <div className="min-w-0 flex-1 mr-4">
                  <p className="text-sm font-medium text-foreground truncate">
                    {task.title}
                  </p>
                  {task.dueDate && (
                    <p className="text-xs text-foreground-muted mt-0.5">
                      Due {formatDate(task.dueDate)}
                    </p>
                  )}
                </div>
                <StatusBadge variant={statusVariant(task.completed)}>
                  {statusLabel(task.completed)}
                </StatusBadge>
              </div>
            ))}
          </Card>
        )}
      </div>
    </div>
  );
}

DashboardPage.propTypes = {};
