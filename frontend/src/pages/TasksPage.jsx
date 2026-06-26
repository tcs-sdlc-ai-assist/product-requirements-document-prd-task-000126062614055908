import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import { useToast } from '../contexts/ToastContext';
import SearchBar from '../components/ui/SearchBar';
import Select from '../components/ui/Select';
import Tabs from '../components/ui/Tabs';
import Button from '../components/ui/Button';
import TaskQuickAdd from '../components/tasks/TaskQuickAdd';
import TaskList from '../components/tasks/TaskList';
import TaskForm from '../components/tasks/TaskForm';

const COMPLETION_TABS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'completed', label: 'Completed' },
];

const SORT_OPTIONS = [
  { value: 'createdAt:desc', label: 'Newest first' },
  { value: 'createdAt:asc', label: 'Oldest first' },
  { value: 'dueDate:asc', label: 'Due date (earliest)' },
  { value: 'dueDate:desc', label: 'Due date (latest)' },
  { value: 'priority:desc', label: 'Priority (high → low)' },
  { value: 'priority:asc', label: 'Priority (low → high)' },
  { value: 'title:asc', label: 'Title (A → Z)' },
  { value: 'title:desc', label: 'Title (Z → A)' },
];

function buildParams(filters) {
  const params = {};
  if (filters.completed === 'active') {
    params.completed = 'false';
  } else if (filters.completed === 'completed') {
    params.completed = 'true';
  }
  if (filters.search) {
    params.search = filters.search;
  }
  if (filters.sort) {
    params.sort = filters.sort;
  }
  return params;
}

export default function TasksPage() {
  const { addToast } = useToast();

  const [tasks, setTasks] = useState([]);
  const [lists, setLists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quickAddLoading, setQuickAddLoading] = useState(false);

  const [filters, setFilters] = useState({
    completed: 'all',
    search: '',
    sort: 'createdAt:desc',
  });

  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = buildParams(filters);
      const response = await api.get('/api/tasks', { params });
      setTasks(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      const message =
        err.response?.data?.error || 'Failed to load tasks. Please try again.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchLists = useCallback(async () => {
    try {
      const response = await api.get('/api/lists');
      setLists(Array.isArray(response.data) ? response.data : []);
    } catch {
      // Lists are optional context; silently degrade
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  useEffect(() => {
    fetchLists();
  }, [fetchLists]);

  const enrichTaskWithList = useCallback(
    (task) => {
      if (task.listId) {
        const list = lists.find((l) => l.id === task.listId);
        return { ...task, listTitle: list ? list.title : undefined };
      }
      return { ...task, listTitle: undefined };
    },
    [lists],
  );

  const enrichedTasks = tasks.map(enrichTaskWithList);

  const handleQuickAdd = async (title) => {
    setQuickAddLoading(true);
    try {
      await api.post('/api/tasks', { title });
      addToast('Task created', 'success');
      await fetchTasks();
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to create task';
      addToast(message, 'error');
      throw err;
    } finally {
      setQuickAddLoading(false);
    }
  };

  const handleCreate = async (data) => {
    try {
      await api.post('/api/tasks', data);
      addToast('Task created', 'success');
      await fetchTasks();
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to create task';
      addToast(message, 'error');
      throw err;
    }
  };

  const handleUpdate = async (data) => {
    if (!editingTask) return;
    try {
      await api.put(`/api/tasks/${editingTask.id}`, data);
      addToast('Task updated', 'success');
      await fetchTasks();
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to update task';
      addToast(message, 'error');
      throw err;
    }
  };

  const handleToggle = async (taskId) => {
    try {
      await api.patch(`/api/tasks/${taskId}/toggle`);
      await fetchTasks();
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to update task';
      addToast(message, 'error');
    }
  };

  const handleDelete = async (taskId) => {
    try {
      await api.delete(`/api/tasks/${taskId}`);
      addToast('Task deleted', 'success');
      await fetchTasks();
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to delete task';
      addToast(message, 'error');
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setFormOpen(true);
  };

  const handleFormClose = () => {
    setFormOpen(false);
    setEditingTask(null);
  };

  const handleFormSubmit = editingTask ? handleUpdate : handleCreate;

  const handleSearchChange = (value) => {
    setFilters((prev) => ({ ...prev, search: value }));
  };

  const handleCompletionChange = (tabId) => {
    setFilters((prev) => ({ ...prev, completed: tabId }));
  };

  const handleSortChange = (e) => {
    setFilters((prev) => ({ ...prev, sort: e.target.value }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-foreground">Tasks</h1>
        <Button
          variant="primary"
          size="sm"
          onClick={() => {
            setEditingTask(null);
            setFormOpen(true);
          }}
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
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          New Task
        </Button>
      </div>

      <TaskQuickAdd onAdd={handleQuickAdd} loading={quickAddLoading} />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <Tabs
          tabs={COMPLETION_TABS}
          activeTab={filters.completed}
          onChange={handleCompletionChange}
        />

        <div className="flex items-end gap-3">
          <SearchBar
            value={filters.search}
            onChange={handleSearchChange}
            placeholder="Search tasks…"
            className="w-full sm:w-56"
          />
          <Select
            id="task-sort"
            options={SORT_OPTIONS}
            value={filters.sort}
            onChange={handleSortChange}
            className="w-full sm:w-48"
          />
        </div>
      </div>

      <TaskList
        tasks={enrichedTasks}
        loading={loading}
        error={error}
        onToggle={handleToggle}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <TaskForm
        isOpen={formOpen}
        onClose={handleFormClose}
        onSubmit={handleFormSubmit}
        task={editingTask}
        lists={lists}
      />
    </div>
  );
}
