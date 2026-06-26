import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import Modal from '../ui/Modal';
import FormField from '../ui/FormField';
import Select from '../ui/Select';
import Checkbox from '../ui/Checkbox';
import Button from '../ui/Button';

const PRIORITY_OPTIONS = [
  { value: '', label: 'None' },
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

function getInitialValues(task) {
  if (task) {
    return {
      title: task.title || '',
      notes: task.notes || '',
      dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '',
      priority: task.priority || '',
      listId: task.listId || '',
      completed: task.completed ?? false,
    };
  }
  return {
    title: '',
    notes: '',
    dueDate: '',
    priority: '',
    listId: '',
    completed: false,
  };
}

function validate(values) {
  const errors = {};
  if (!values.title.trim()) {
    errors.title = 'Title is required';
  } else if (values.title.trim().length > 255) {
    errors.title = 'Title must be 255 characters or fewer';
  }
  if (values.notes.length > 1024) {
    errors.notes = 'Notes must be 1024 characters or fewer';
  }
  return errors;
}

export default function TaskForm({ isOpen, onClose, onSubmit, task = null, lists = [] }) {
  const [values, setValues] = useState(getInitialValues(task));
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setValues(getInitialValues(task));
      setErrors({});
      setSubmitting(false);
    }
  }, [isOpen, task]);

  const handleChange = (field) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        title: values.title.trim(),
        notes: values.notes.trim() || null,
        dueDate: values.dueDate ? new Date(values.dueDate).toISOString() : null,
        priority: values.priority || null,
        listId: values.listId || null,
        completed: values.completed,
      };
      await onSubmit(payload);
      onClose();
    } catch {
      // Error handling is done in the parent via toast
    } finally {
      setSubmitting(false);
    }
  };

  const isEdit = task !== null;
  const listOptions = [
    { value: '', label: 'No list' },
    ...lists.map((l) => ({ value: l.id, label: l.title })),
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEdit ? 'Edit Task' : 'Create Task'} size="md">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <FormField
          label="Title"
          id="task-title"
          required
          error={errors.title}
          value={values.title}
          onChange={handleChange('title')}
          placeholder="Enter task title"
          maxLength={255}
        />

        <FormField label="Notes" id="task-notes" error={errors.notes}>
          <textarea
            id="task-notes"
            value={values.notes}
            onChange={handleChange('notes')}
            placeholder="Add notes…"
            maxLength={1024}
            rows={3}
            aria-invalid={errors.notes ? true : undefined}
            aria-describedby={errors.notes ? 'task-notes-error' : undefined}
            className="w-full border border-border rounded bg-background text-foreground px-3 py-2 text-sm transition-colors duration-fast placeholder:text-foreground-muted focus:outline-none focus:ring-2 focus:ring-ring resize-none"
          />
        </FormField>

        <FormField label="Due Date" id="task-dueDate" type="date">
          <input
            id="task-dueDate"
            type="date"
            value={values.dueDate}
            onChange={handleChange('dueDate')}
            className="w-full border border-border rounded bg-background text-foreground px-3 py-2 text-sm transition-colors duration-fast focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </FormField>

        <Select
          label="Priority"
          id="task-priority"
          options={PRIORITY_OPTIONS}
          value={values.priority}
          onChange={handleChange('priority')}
        />

        <Select
          label="List"
          id="task-listId"
          options={listOptions}
          value={values.listId}
          onChange={handleChange('listId')}
        />

        {isEdit && (
          <Checkbox
            id="task-completed"
            label="Completed"
            checked={values.completed}
            onChange={handleChange('completed')}
          />
        )}

        <div className="flex items-center justify-end gap-3 pt-2">
          <Button variant="secondary" size="sm" onClick={onClose} disabled={submitting}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" loading={submitting}>
            {isEdit ? 'Save Changes' : 'Create Task'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

TaskForm.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  task: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    notes: PropTypes.string,
    dueDate: PropTypes.string,
    priority: PropTypes.oneOf(['low', 'medium', 'high']),
    completed: PropTypes.bool.isRequired,
    listId: PropTypes.string,
  }),
  lists: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
    }),
  ),
};
