import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import FormField from '../components/ui/FormField';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values) {
  const errors = {};
  if (!values.email.trim()) {
    errors.email = 'Email is required';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Enter a valid email address';
  }
  if (!values.password) {
    errors.password = 'Password is required';
  } else if (values.password.length < 8) {
    errors.password = 'Password must be at least 8 characters';
  } else if (values.password.length > 72) {
    errors.password = 'Password must be at most 72 characters';
  }
  return errors;
}

export default function RegisterPage() {
  const { user, register } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const validationErrors = validateForm({ email, password });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      await register(email.trim(), password);
      addToast('Registration successful! Please sign in.', 'success');
      navigate('/login', { replace: true });
    } catch (err) {
      const status = err.response?.status;
      if (status === 409) {
        setServerError('An account with this email already exists.');
      } else if (status === 400) {
        const details = err.response?.data?.details;
        if (details) {
          const fieldErrors = {};
          if (details.email) fieldErrors.email = details.email;
          if (details.password) fieldErrors.password = details.password;
          if (Object.keys(fieldErrors).length > 0) {
            setErrors(fieldErrors);
          } else {
            setServerError(err.response?.data?.error || 'Validation failed. Please check your input.');
          }
        } else {
          setServerError(err.response?.data?.error || 'Validation failed. Please check your input.');
        }
      } else {
        setServerError('Something went wrong. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md">
        <h1 className="text-2xl font-semibold text-foreground text-center mb-6">
          Create Account
        </h1>

        {serverError && (
          <div
            role="alert"
            className="mb-4 rounded-md border border-error bg-error/10 px-4 py-3 text-sm text-error"
          >
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <FormField
            label="Email"
            id="register-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            placeholder="you@example.com"
            autoComplete="email"
          />

          <FormField
            label="Password"
            id="register-password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            placeholder="Min 8 characters"
            autoComplete="new-password"
          />

          <Button type="submit" loading={submitting} className="w-full mt-2">
            Create Account
          </Button>
        </form>

        <p className="mt-4 text-center text-sm text-foreground-muted">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-medium text-primary-600 hover:text-primary-700 transition-colors duration-fast"
          >
            Sign In
          </Link>
        </p>
      </Card>
    </div>
  );
}

RegisterPage.propTypes = {};
