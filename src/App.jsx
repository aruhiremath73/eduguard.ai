import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Predict from './pages/Predict';
import Students from './pages/Students';
import About from './pages/About';

const PAGE_TITLES = {
  dashboard: 'Dashboard',
  predict: 'Predict',
  students: 'Students',
  about: 'About',
};

const LAST_UPDATED = 'Aug 14, 2026 · 9:35 AM';

function renderPage(page) {
  switch (page) {
    case 'dashboard':
      return <Dashboard />;
    case 'predict':
      return <Predict />;
    case 'students':
      return <Students />;
    case 'about':
      return <About />;
    default:
      return <Dashboard />;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        mobileOpen={mobileOpen}
        onMobileOpen={() => setMobileOpen(true)}
        onMobileClose={() => setMobileOpen(false)}
      />

      <div className="md:pl-64">
        <header className="sticky top-0 z-20 border-b border-card-border bg-white/90 backdrop-blur-sm">
          <div className="flex items-center justify-between px-4 py-4 sm:px-6 md:px-8">
            <h1 className="pl-10 text-xl font-semibold text-gray-900 md:pl-0">
              {PAGE_TITLES[activePage]}
            </h1>
            <p className="text-[10px] text-gray-500 sm:text-xs">
              Last updated: {LAST_UPDATED}
            </p>
          </div>
        </header>

        <main
          key={activePage}
          className="page-enter px-4 py-6 sm:px-6 md:px-8"
        >
          {renderPage(activePage)}
        </main>
      </div>
    </div>
  );
}
