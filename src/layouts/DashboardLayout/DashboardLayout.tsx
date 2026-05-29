import { ReactElement, useState, useRef, useEffect } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { LayoutGrid, Users, Settings, Menu, LogOut, ChevronUp, Loader2 } from 'lucide-react';
import { useAuthStore } from '../../store/auth.store';
import { useUiStore } from '../../store/ui.store';
import { getInitials } from '../../utils/format';
import { logoutUser } from '../../api/auth.api';
import './DashboardLayout.css';

const NAV_ITEMS = [
  {
    to: '/dashboard',
    label: 'Dashboard',
    icon: <LayoutGrid size={16} />,
  },
  {
    to: '/users',
    label: 'Users',
    icon: <Users size={16} />,
  },
  {
    to: '/settings',
    label: 'Settings',
    icon: <Settings size={16} />,
  },
];

const PAGE_TITLES: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/users': 'User Management',
  '/settings': 'Settings',
};

export const DashboardLayout = (): ReactElement => {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const { sidebarOpen, toggleSidebar, setSidebarOpen } = useUiStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const addToast = useUiStore((s) => s.addToast);

  // Disable scrolling on mobile when sidebar is open
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [sidebarOpen]);

  const handleLogout = async (): Promise<void> => {
    setIsLoggingOut(true);
    try {
      await logoutUser();
      logout();
      navigate('/login', { replace: true });
    } catch {
      addToast('Logout failed. Please try again.', 'error');
    } finally {
      setIsLoggingOut(false);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const pageTitle = PAGE_TITLES[location.pathname] ?? 'Dashboard';

  return (
    <div className="dashboard-layout">
      <aside className={`sidebar${sidebarOpen ? ' sidebar--open' : ''}`}>
        <div className="sidebar__logo">
          <div className="sidebar__logo-mark">
            <img
              src="https://orqafpv.com/favicons/favicon-32x32.png"
              alt="Orqa Logo"
              width={16}
              height={16}
            />
          </div>
          <span className="sidebar__logo-name">Orqa Dashboard</span>
        </div>

        <nav className="sidebar__nav" aria-label="Main navigation">
          <span className="sidebar__section-label">Main</span>
          {NAV_ITEMS.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `sidebar__link${isActive ? ' sidebar__link--active' : ''}`
              }
              onClick={() => setSidebarOpen(false)}
            >
              <span className="sidebar__link-icon">{icon}</span>
              {label}
            </NavLink>
          ))}
        </nav>

        {user && (
          <div className="sidebar__user-section" ref={userMenuRef}>
            {userMenuOpen && (
              <div className="sidebar__user-menu">
                <div className="sidebar__user-menu-header">
                  <span className="sidebar__user-menu-name">{user.name}</span>
                  <span className="sidebar__user-menu-email">{user.email}</span>
                </div>
                <button
                  className="sidebar__user-menu-item"
                  onClick={() => {
                    navigate('/settings');
                    setUserMenuOpen(false);
                    setSidebarOpen(false);
                  }}
                >
                  <Settings size={14} />
                  Account Settings
                </button>
                <div className="sidebar__user-menu-divider" />
                <button
                  className="sidebar__user-menu-item sidebar__user-menu-item--danger"
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                >
                  {isLoggingOut ? <Loader2 size={14} className="spinner" /> : <LogOut size={14} />}
                  {isLoggingOut ? 'Logging out...' : 'Log out'}
                </button>
              </div>
            )}
            <button
              className={`sidebar__user-toggle${userMenuOpen ? ' sidebar__user-toggle--active' : ''}`}
              onClick={() => setUserMenuOpen(!userMenuOpen)}
            >
              <div
                className="avatar avatar--sm sidebar__user-avatar"
                style={{ backgroundColor: user.avatarColor }}
              >
                {getInitials(user.name)}
              </div>
              <div className="sidebar__user-info">
                <span className="sidebar__user-name">{user.name}</span>
                <span className="sidebar__user-role">{user.role}</span>
              </div>
              <ChevronUp
                size={14}
                className={`sidebar__user-chevron${userMenuOpen ? ' rotate' : ''}`}
              />
            </button>
          </div>
        )}
      </aside>

      {sidebarOpen && (
        <div
          className="sidebar__overlay"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <header className="navbar">
        <div className="navbar__left">
          <button
            className="navbar__hamburger"
            onClick={toggleSidebar}
            aria-label="Toggle navigation"
          >
            <Menu size={18} />
          </button>
          <h1 className="navbar__page-title">{pageTitle}</h1>
        </div>
        {user && (
          <NavLink
            to="/settings"
            className="navbar__user-mobile"
            onClick={() => setSidebarOpen(false)}
          >
            <div
              className="avatar avatar--sm navbar__user-avatar"
              style={{ backgroundColor: user.avatarColor }}
            >
              {getInitials(user.name)}
            </div>
          </NavLink>
        )}
      </header>

      <main className="dashboard-layout__content">
        <Outlet />
      </main>
    </div>
  );
};
