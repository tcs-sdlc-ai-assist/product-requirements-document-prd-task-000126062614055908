import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const FEATURES = [
  {
    title: 'Task Management',
    description: 'Create, organize, and track your tasks with ease. Set priorities and deadlines to stay on top of your work.',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
  {
    title: 'List Organization',
    description: 'Group related tasks into lists. Keep projects, personal goals, and daily routines neatly separated.',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <line x1="8" y1="6" x2="21" y2="6" />
        <line x1="8" y1="12" x2="21" y2="12" />
        <line x1="8" y1="18" x2="21" y2="18" />
        <line x1="3" y1="6" x2="3.01" y2="6" />
        <line x1="3" y1="12" x2="3.01" y2="12" />
        <line x1="3" y1="18" x2="3.01" y2="18" />
      </svg>
    ),
  },
  {
    title: 'Stay Focused',
    description: 'A clean, distraction-free interface designed to help you concentrate on what matters most.',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
];

export default function LandingPage() {
  const { user, loading } = useAuth();

  if (!loading && user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-border bg-surface px-4 py-4 sm:px-8">
        <span className="text-lg font-semibold text-foreground select-none">
          Task Manager
        </span>
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="rounded px-4 py-2 text-sm font-medium text-foreground-muted hover:bg-surface-raised hover:text-foreground transition-colors duration-fast"
          >
            Sign In
          </Link>
          <Link
            to="/register"
            className="rounded bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 transition-colors duration-fast"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-8 sm:py-32">
        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Organize Your Tasks, Simplify Your Life
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-foreground-muted leading-relaxed">
          A clean, focused task manager that helps you stay organized without the clutter. Create lists, manage tasks, and get things done.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            to="/register"
            className="inline-flex items-center justify-center rounded bg-primary-600 px-6 py-3 text-sm font-medium text-white hover:bg-primary-700 transition-colors duration-fast"
          >
            Get Started
          </Link>
          <Link
            to="/login"
            className="inline-flex items-center justify-center rounded border border-border px-6 py-3 text-sm font-medium text-foreground hover:bg-surface-raised transition-colors duration-fast"
          >
            Sign In
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-border bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-8">
          <h2 className="text-center text-2xl font-semibold text-foreground sm:text-3xl">
            Everything you need to stay productive
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-foreground-muted">
            Simple tools designed around the way you work.
          </p>

          <div className="mt-16 grid gap-12 sm:grid-cols-3">
            {FEATURES.map((feature) => (
              <div key={feature.title} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-md border border-border text-primary-600">
                  {feature.icon}
                </div>
                <h3 className="mt-5 text-lg font-medium text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-foreground-muted leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-4 py-6 text-center text-sm text-foreground-muted">
        <p>&copy; {new Date().getFullYear()} Task Manager. All rights reserved.</p>
      </footer>
    </div>
  );
}

LandingPage.propTypes = {};
