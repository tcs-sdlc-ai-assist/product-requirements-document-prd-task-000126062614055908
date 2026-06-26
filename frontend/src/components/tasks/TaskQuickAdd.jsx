import { useState } from 'react';
import PropTypes from 'prop-types';
import Button from '../ui/Button';

export default function TaskQuickAdd({ onAdd, loading = false }) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  const validate = () => {
    if (!title.trim()) {
      setError('Title is required');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await onAdd(title.trim());
      setTitle('');
      setError('');
    } catch {
      // Error handling is done in the parent via toast
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-start gap-3">
      <div className="flex-1">
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError('');
          }}
          onKeyDown={handleKeyDown}
          placeholder="Add a new task…"
          maxLength={255}
          aria-label="New task title"
          aria-invalid={error ? true : undefined}
          className="w-full border border-border rounded bg-background text-foreground px-3 py-2 text-sm transition-colors duration-fast placeholder:text-foreground-muted focus:outline-none focus:ring-2 focus:ring-ring"
        />
        {error && (
          <p role="alert" className="mt-1 text-sm text-error">
            {error}
          </p>
        )}
      </div>
      <Button type="submit" variant="primary" size="md" loading={loading} disabled={loading}>
        Add
      </Button>
    </form>
  );
}

TaskQuickAdd.propTypes = {
  onAdd: PropTypes.func.isRequired,
  loading: PropTypes.bool,
};
