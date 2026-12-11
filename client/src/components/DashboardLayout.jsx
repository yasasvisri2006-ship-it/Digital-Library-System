import { AnimatePresence, motion } from 'framer-motion';
import {
  Bell,
  BookOpen,
  ChevronDown,
  Cloud,
  Layers3,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { navigationItems } from '../data/navigation';
import { publicDashboardProfile } from '../data/publicDashboardProfile';
import { useAuth } from '../context/AuthContext';
import { getInitials, getProfilePhotoUrl } from '../services/profilePhoto';

const cloudNavigationItems = [
  { label: 'Dashboard', to: '/cloud-aws', icon: LayoutDashboard },
  { label: 'Modules', to: '/cloud-aws/modules', icon: Layers3 },
  { label: 'Cloud Learning Hub', to: '/cloud-aws/learning', icon: BookOpen },
];

function BrandMark({ isCloudLibrary }) {
  return (
    <div className="header-branding">
      <div className="university-lockup" aria-label={isCloudLibrary ? 'Cloud Computing Library branding' : 'Data Science Digital Library branding'}>
        {isCloudLibrary
          ? <span className="cloud-brand-mark"><Cloud size={26} strokeWidth={1.7} /></span>
          : <img className="university-logo-image" src="/images/data-science-library-seal.svg" alt="Data Science Library emblem" />}
        <span className="university-copy"><strong>MOHAN BABU</strong><small>UNIVERSITY</small></span>
      </div>
      <span className="branding-divider" />
      <div className="library-lockup">
        {isCloudLibrary ? <Cloud size={36} strokeWidth={1.7} /> : <BookOpen size={36} strokeWidth={1.7} />}
        <span><strong>{isCloudLibrary ? 'CLOUD COMPUTING DIGITAL LIBRARY' : 'DATA SCIENCE DIGITAL LIBRARY'}</strong></span>
      </div>
    </div>
  );
}

function StudentAvatar({ user, className = 'profile-avatar' }) {
  const [failedPhotoUrl, setFailedPhotoUrl] = useState('');
  const photoUrl = user?.isDemo
    ? '/images/student-photo.png'
    : getProfilePhotoUrl(user?.studentProfile);
  const hasPhoto = Boolean(photoUrl && failedPhotoUrl !== photoUrl);

  return (
    <span className={className}>
      {hasPhoto && photoUrl
        ? <img src={photoUrl} alt="" crossOrigin="use-credentials" onError={() => setFailedPhotoUrl(photoUrl)} />
      : getInitials(user?.name || publicDashboardProfile.name)}
    </span>
  );
}

function Sidebar({ mobileOpen, onClose }) {
  const location = useLocation();
  const { user } = useAuth();
  const isCloudLibrary = location.pathname.startsWith('/cloud-aws');
  const [isDesktopCloud, setIsDesktopCloud] = useState(
    () => isCloudLibrary && window.innerWidth > 700,
  );
  useEffect(() => {
    if (!isCloudLibrary || typeof window.matchMedia !== 'function') return undefined;
    const desktopQuery = window.matchMedia('(min-width: 701px)');
    const updateDesktopState = () => setIsDesktopCloud(desktopQuery.matches);
    updateDesktopState();
    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener('change', updateDesktopState);
      return () => desktopQuery.removeEventListener('change', updateDesktopState);
    }
    desktopQuery.addListener(updateDesktopState);
    return () => desktopQuery.removeListener(updateDesktopState);
  }, [isCloudLibrary]);
  const isDesktopSidebarOpen = isCloudLibrary && isDesktopCloud;
  const isSidebarVisible = mobileOpen || isDesktopSidebarOpen;
  const visibleNavigationItems = isCloudLibrary
    ? cloudNavigationItems
    : navigationItems.filter((item) => user?.role === 'admin'
      ? item.roles?.includes('admin')
      : !item.roles || item.roles.includes('student'));
  const isNavigationActive = (to) => location.pathname === to
    || (to !== '/digital-library' && to !== '/cloud-aws' && location.pathname.startsWith(`${to}/`));

  return (
    <>
      <AnimatePresence>
        {mobileOpen && (
          <motion.button
            type="button"
            className="sidebar-backdrop"
            aria-label="Close navigation overlay"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>
      <aside
        id="student-portal-sidebar"
        className={`portal-sidebar${mobileOpen ? ' is-open' : ''}${isDesktopSidebarOpen ? ' is-desktop-open' : ''}`}
        aria-hidden={!isSidebarVisible}
        inert={!isSidebarVisible}
      >
        <div className="sidebar-brand">
          <span className="sidebar-mobile-title">{isCloudLibrary ? 'CLOUD COMPUTING' : 'YOUR PORTAL'}</span>
          <button className="mobile-close icon-button" type="button" onClick={onClose} aria-label="Close sidebar">
            <X size={19} />
          </button>
        </div>

        <nav className="sidebar-navigation" aria-label={isCloudLibrary ? 'Cloud Computing navigation' : 'Student portal navigation'}>
          {visibleNavigationItems.map(({ label, to, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={`navigation-link${isNavigationActive(to) ? ' active' : ''}`}
              onClick={onClose}
              aria-current={isNavigationActive(to) ? 'page' : undefined}
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-quote">
            <span>Learn</span>
            <span>Grow</span>
            <span>Excel</span>
          </div>
          <div className="sidebar-campus-art" role="img" aria-label="Decorative campus illustration placeholder; add an approved campus image at client/public/images/mbu-campus.jpg">
            <span className="sidebar-campus-label">Campus illustration</span>
            <span className="sidebar-campus-building campus-building-one" />
            <span className="sidebar-campus-building campus-building-two" />
            <span className="sidebar-campus-building campus-building-three" />
          </div>
          <small className="sidebar-version">{isCloudLibrary ? 'CLOUD COMPUTING LIBRARY' : 'MBU · STUDENT PORTAL'}</small>
        </div>
      </aside>
    </>
  );
}

function Topbar({ menuOpen, onMenuToggle }) {
  const [search, setSearch] = useState('');
  const [openPanel, setOpenPanel] = useState('');
  const [logoutError, setLogoutError] = useState('');
  const { user, logout } = useAuth();
  const displayedUser = user || publicDashboardProfile;
  const navigate = useNavigate();
  const location = useLocation();
  const isDashboard = location.pathname === '/' || location.pathname === '/dashboard';
  const isCloudLibrary = location.pathname.startsWith('/cloud-aws');

  function submitSearch(event) {
    event.preventDefault();
    const query = search.trim();
    if (!query) return;
    navigate(`/search?q=${encodeURIComponent(query)}`);
    setOpenPanel('');
  }

  function togglePanel(panel) {
    setOpenPanel((current) => current === panel ? '' : panel);
  }

  async function handleLogout() {
    setLogoutError('');
    try {
      await logout();
      navigate('/dashboard', { replace: true });
    } catch (error) {
      setLogoutError(error.response?.data?.message || 'Unable to sign out. Please try again.');
    }
  }

  return (
    <header className={`portal-topbar${isDashboard ? ' homepage-topbar' : ''}${isCloudLibrary ? ' cloud-library-topbar' : ''}`}>
      <div className="topbar-brand-area">
        <button
          className="mobile-menu-toggle icon-button"
          type="button"
          onClick={onMenuToggle}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="student-portal-sidebar"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <Link to="/" className="topbar-home-link" aria-label={`${isCloudLibrary ? 'Cloud Computing' : 'Data Science'} Digital Library home`}>
          <BrandMark isCloudLibrary={isCloudLibrary} />
        </Link>
        <Link to="/" className="mobile-brand" aria-label={`${isCloudLibrary ? 'Cloud Computing' : 'Data Science'} Digital Library home`}>
          {isCloudLibrary ? <Cloud size={18} strokeWidth={1.8} /> : <BookOpen size={18} strokeWidth={1.8} />}
          <span><b>{isCloudLibrary ? 'CLOUD COMPUTING LIBRARY' : 'DATA SCIENCE DIGITAL LIBRARY'}</b></span>
        </Link>
      </div>

      <div className="topbar-actions">
        <form className="portal-search" role="search" onSubmit={submitSearch}>
          <Search size={17} />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search notes, labs, assignments..."
            aria-label="Search notes, labs, assignments"
          />
          <kbd>↵</kbd>
        </form>

        {user ? (
          <>
            <div className="action-menu-wrap">
              <button
                type="button"
                className={`icon-button notification-button${openPanel === 'notifications' ? ' selected' : ''}`}
                aria-label="Notifications"
                aria-expanded={openPanel === 'notifications'}
                onClick={() => togglePanel('notifications')}
              >
                <Bell size={19} />
              </button>
              {openPanel === 'notifications' && (
                <div className="action-popover notification-popover">
                  <div className="popover-heading"><strong>Notifications</strong><span>Just for you</span></div>
                  <div className="popover-empty">
                    <span className="popover-empty-icon"><Bell size={18} /></span>
                    <strong>You’re all caught up</strong>
                    <span>New updates will appear here.</span>
                  </div>
                </div>
              )}
            </div>
            <div className="action-menu-wrap">
              <button
                type="button"
                className={`profile-trigger${openPanel === 'profile' ? ' selected' : ''}`}
                aria-expanded={openPanel === 'profile'}
                aria-label="Open profile menu"
                onClick={() => togglePanel('profile')}
              >
                <StudentAvatar user={displayedUser} />
                <span className="profile-trigger-copy"><strong>{user.name}</strong><small>{user.role}</small></span>
                <ChevronDown size={15} />
              </button>
              {openPanel === 'profile' && (
                <div className="action-popover profile-popover">
                  <div className="profile-popover-heading">
                    <StudentAvatar user={displayedUser} />
                    <span><strong>{user.name}</strong><small>{user.studentProfile?.department || user.role}</small></span>
                  </div>
                  {isCloudLibrary ? (
                    <>
                      <Link to="/cloud-aws" onClick={() => setOpenPanel('')}>Cloud Library</Link>
                      <Link to="/cloud-aws/learning" onClick={() => setOpenPanel('')}>Cloud Learning Hub</Link>
                      <Link to="/my-profile" onClick={() => setOpenPanel('')}>My profile</Link>
                    </>
                  ) : (
                    <>
                      <Link to="/modules" onClick={() => setOpenPanel('')}>Modules</Link>
                      <Link to="/my-subjects" onClick={() => setOpenPanel('')}>My subjects</Link>
                      <Link to="/my-profile" onClick={() => setOpenPanel('')}>My profile</Link>
                      <Link to="/settings" onClick={() => setOpenPanel('')}>Settings</Link>
                      <Link to="/digital-library" onClick={() => setOpenPanel('')}>Digital library</Link>
                      <Link to="/my-resume" onClick={() => setOpenPanel('')}>My resume</Link>
                      <Link to="/certificates" onClick={() => setOpenPanel('')}>My certificates</Link>
                    </>
                  )}
                  {logoutError && <div className="logout-error-message" role="alert">{logoutError}</div>}
                  <button className="profile-logout-action" type="button" onClick={handleLogout}>
                    <LogOut size={15} /> Sign out
                  </button>
                </div>
              )}
            </div>
          </>
        ) : <span className="public-preview-badge">Public preview</span>}
      </div>
      <svg className="header-floral" viewBox="0 0 78 110" aria-hidden="true">
        <path d="M78 99C57 79 51 51 58 9" fill="none" stroke="#efcbd0" strokeWidth="1.5" />
        <path d="M61 37C43 31 40 21 43 11c13 4 19 13 18 26Zm-5 20c-17-2-24-10-24-21 14 1 23 8 24 21Zm7 4c17-8 21-18 17-29-13 6-19 15-17 29Zm5 18c15-10 18-20 12-30-12 8-16 18-12 30Z" fill="#f9e9ea" />
        <path d="M4 103c16-14 22-32 19-59" fill="none" stroke="#f0d4d7" strokeWidth="1.3" />
        <path d="M23 61C10 57 6 50 8 42c10 3 15 9 15 19Zm-2 15C9 74 4 67 6 59c10 4 15 9 15 17Zm1 4c12-6 15-14 12-22-9 5-13 12-12 22Z" fill="#fbefef" />
      </svg>
    </header>
  );
}

export default function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isCloudLibrary = location.pathname.startsWith('/cloud-aws');

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    function closeOnEscape(event) {
      if (event.key === 'Escape') setMobileOpen(false);
    }
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [mobileOpen]);

  return (
    <div className={`portal-shell${isCloudLibrary ? ' cloud-library-shell' : ''}`}>
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="portal-main">
        <Topbar menuOpen={mobileOpen} onMenuToggle={() => setMobileOpen((open) => !open)} />
        <main className="portal-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname + location.search}
              className="route-content"
              initial={{ opacity: 0, y: 9 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
