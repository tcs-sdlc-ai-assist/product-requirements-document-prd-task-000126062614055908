import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import Modal from '../ui/Modal';
import FormField from '../ui/FormField';
import Button from '../ui/Button';

const MAX_TITLE_LENGTH = 255;

export default function ListForm({ isOpen, onClose, onSubmit, list }) {
  const isEdit = Boolean(list);
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTitle(list ? list.title : '');
      setError('');
      setSubmitting(false);
    }
  }, [isOpen, list]);

  const validate = () => {
    const trimmed = title.trim();
    if (!trimmed) {
      setError('Title is required');
      return false;
    }
    if (trimmed.length > MAX_TITLE_LENGTH) {
      setError(`Title must be ${MAX_TITLE_LENGTH} characters or fewer`);
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await onSubmit({ title: title.trim() });
      onClose();
    } catch {
      // Parent handles toast; keep modal open for retry
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? 'Rename List' : 'New List'}
      size="sm"
    >
      <form onSubmit={handleSubmit} noValidate>
        <FormField
          label="Title"
          id="list-title"
          required
          error={error}
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError('');
          }}
          maxLength={MAX_TITLE_LENGTH}
          placeholder="Enter list title"
          autoFocus
        />

        <div className="mt-6 flex items-center justify-end gap-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={onClose}
            disabled={submitting}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="sm"
            loading={submitting}
          >
            {isEdit ? 'Save' : 'Create'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

ListForm.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  list: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
  }),
};

ListForm.defaultProps = {
  list: null,
};
