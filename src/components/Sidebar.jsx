import {
  LayoutDashboard,
  Brain,
  Users,
  Info,
  GraduationCap,
  X,
  Menu,
} from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'predict', label: 'Predict', icon: Brain },
  { id: 'students', label: 'Students', icon: Users },
  { id: 'about', label: 'About', icon: Info },
];

function NavContent({ activePage, onNavigate, onClose }) {
  return (
    <>
      <div className="border-b border-card-border bg-gradient-to-r from-violet-tint to-white px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="gradient-accent flex h-10 w-10 items-center justify-center rounded-xl shadow-sm">
            <GraduationCap className="h-5 w-5 text-white" aria-hidden="true" />
          </div>
          <span className="text-lg font-semibold text-gray-900">EduGuard AI</span>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-4" aria-label="Main navigation">
        {navItems.map(({ id, label, icon: Icon }) => {
          const isActive = activePage === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                onNavigate(id);
                onClose?.();
              }}
              className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50 ${
                isActive
                  ? 'border-l-4 border-primary bg-violet-tint text-primary'
                  : 'border-l-4 border-transparent text-gray-600 hover:bg-violet-tint/60 hover:text-primary'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
              {label}
            </button>
          );
        })}
      </nav>
    </>
  );
}

export default function Sidebar({
  activePage,
  onNavigate,
  mobileOpen,
  onMobileOpen,
  onMobileClose,
}) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-card-border bg-white md:flex">
        <NavContent activePage={activePage} onNavigate={onNavigate} />
      </aside>

      {/* Mobile hamburger */}
      <button
        type="button"
        onClick={onMobileOpen}
        className="fixed left-4 top-4 z-40 rounded-lg border border-card-border bg-white p-2 text-primary shadow-card transition hover:bg-violet-tint focus-visible:ring-primary md:hidden"
        aria-label="Open navigation menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={onMobileClose}
          aria-label="Close navigation menu"
        />
      )}

      {/* Mobile drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-card-border bg-white transition-transform duration-200 md:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-hidden={!mobileOpen}
      >
        <button
          type="button"
          onClick={onMobileClose}
          className="absolute right-3 top-4 rounded-lg p-1.5 text-gray-500 transition hover:bg-violet-tint hover:text-primary focus-visible:ring-primary"
          aria-label="Close menu"
        >
          <X className="h-5 w-5" />
        </button>
        <NavContent
          activePage={activePage}
          onNavigate={onNavigate}
          onClose={onMobileClose}
        />
      </aside>
    </>
  );
}
