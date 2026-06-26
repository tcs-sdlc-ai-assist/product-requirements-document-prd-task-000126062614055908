import { useState, useCallback } from 'react';
import { Outlet } from 'react-router-dom';
import { ToastProvider } from '../../contexts/ToastContext';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleMenuToggle = useCallback(() => {
    setSidebarOpen((prev) => !prev);
  }, []);

  const handleSidebarClose = useCallback(() => {
    setSidebarOpen(false);
  }, []);

  return (
    <ToastProvider>
      <div className="min-h-screen bg-background">
        <Header onMenuToggle={handleMenuToggle} />
        <Sidebar isOpen={sidebarOpen} onClose={handleSidebarClose} />

        <div className={sidebarOpen ? 'lg:pl-56' : ''}>
          <main className="mx-auto max-w-6xl px-4 pb-8 pt-20 sm:px-6 lg:px-8">
            <Outlet />
          </main>
          <Footer />
        </div>
      </div>
    </ToastProvider>
  );
}
