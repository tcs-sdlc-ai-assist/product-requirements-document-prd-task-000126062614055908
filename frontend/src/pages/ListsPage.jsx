import { useState, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import api from '../services/api';
import { useToast } from '../contexts/ToastContext';
import Button from '../components/ui/Button';
import Skeleton from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import Alert from '../components/ui/Alert';
import ListCard from '../components/lists/ListCard';
import ListForm from '../components/lists/ListForm';

export default function ListsPage() {
  const { addToast } = useToast();

  const [lists, setLists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [formOpen, setFormOpen] = useState(false);
  const [editingList, setEditingList] = useState(null);

  const fetchLists = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/api/lists');
      setLists(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      const message =
        err.response?.data?.error || 'Failed to load lists. Please try again.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLists();
  }, [fetchLists]);

  const handleCreate = async (data) => {
    try {
      await api.post('/api/lists', data);
      addToast('List created', 'success');
      await fetchLists();
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to create list';
      addToast(message, 'error');
      throw err;
    }
  };

  const handleRename = async (data) => {
    if (!editingList) return;
    try {
      await api.put(`/api/lists/${editingList.id}`, data);
      addToast('List renamed', 'success');
      await fetchLists();
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to rename list';
      addToast(message, 'error');
      throw err;
    }
  };

  const handleDelete = async (listId) => {
    try {
      await api.delete(`/api/lists/${listId}`);
      addToast('List deleted', 'success');
      setLists((prev) => prev.filter((l) => l.id !== listId));
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to delete list';
      addToast(message, 'error');
    }
  };

  const openCreate = () => {
    setEditingList(null);
    setFormOpen(true);
  };

  const openRename = (list) => {
    setEditingList(list);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingList(null);
  };

  // Loading skeleton
  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Skeleton variant="text" width="120px" height="28px" />
          <Skeleton variant="rect" width="100px" height="36px" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="border border-border bg-surface rounded-md p-6 space-y-3"
            >
              <Skeleton variant="text" width="70%" height="20px" />
              <Skeleton variant="text" width="40%" height="14px" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold text-foreground">Lists</h1>
        </div>
        <Alert variant="error">
          {error}
        </Alert>
      </div>
    );
  }

  // Empty state
  if (lists.length === 0) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold text-foreground">Lists</h1>
        </div>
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
              <path d="M8 6h13" />
              <path d="M8 12h13" />
              <path d="M8 18h13" />
              <path d="M3 6h.01" />
              <path d="M3 12h.01" />
              <path d="M3 18h.01" />
            </svg>
          }
          title="No lists yet"
          description="Create your first list to organize your tasks."
          action={{ label: 'Create your first list', onClick: openCreate }}
        />
        <ListForm
          isOpen={formOpen}
          onClose={closeForm}
          onSubmit={handleCreate}
          list={null}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-foreground">Lists</h1>
        <Button variant="primary" size="sm" onClick={openCreate}>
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
          New List
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {lists.map((list) => (
          <ListCard
            key={list.id}
            list={list}
            onRename={openRename}
            onDelete={handleDelete}
          />
        ))}
      </div>

      <ListForm
        isOpen={formOpen}
        onClose={closeForm}
        onSubmit={editingList ? handleRename : handleCreate}
        list={editingList}
      />
    </div>
  );
}

ListsPage.propTypes = {};
