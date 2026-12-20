import { Link } from 'react-router-dom';
import { Menu, User } from 'lucide-react';

interface HeaderProps {
  pageTitle?: string;
  username?: string;
  onOpenMobileSidebar: () => void;
}

export default function Header({
  pageTitle = '',
  username = 'Student',
  onOpenMobileSidebar,
}: HeaderProps) {
  return (
    <nav className="navbar app-navbar sticky-top px-3 px-md-4">
      <div className="d-flex align-items-center gap-3 min-w-0">
        <button
          type="button"
          className="btn btn-link p-0 d-lg-none text-decoration-none"
          style={{ color: 'var(--text-primary)' }}
          aria-label="Toggle navigation"
          onClick={onOpenMobileSidebar}
        >
          <Menu size={24} />
        </button>

        <Link to="/home" className="app-brand">
          <span className="app-brand-mark">А</span>
          <span className="app-brand-name">Аудитория</span>
        </Link>

        {pageTitle ? (
          <span className="app-page-title" title={pageTitle}>
            {pageTitle}
          </span>
        ) : null}
      </div>

      <div className="app-user-info">
        <span className="app-user-avatar-fallback">
          <User size={18} />
        </span>
        <span className="app-username">{username}</span>
      </div>
    </nav>
  );
}
