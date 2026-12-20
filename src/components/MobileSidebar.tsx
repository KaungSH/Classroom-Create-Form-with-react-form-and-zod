import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Archive,
  Calendar,
  CheckSquare,
  Home,
  PlusCircle,
  Settings,
  X,
} from 'lucide-react';

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const NAV_ITEMS = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/classrooms/create', label: 'Create classroom', icon: PlusCircle },
  { to: '/assignments/calender', label: 'Calendar', icon: Calendar },
  { to: '/assignments/todo', label: 'To-do', icon: CheckSquare },
  { to: '/classrooms/archived', label: 'Archived classes', icon: Archive },
  { to: '/users/settings', label: 'Settings', icon: Settings },
];

export default function MobileSidebar({ isOpen, onClose }: MobileSidebarProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      <div
        className="offcanvas-backdrop fade show"
        onClick={onClose}
      />

      <div
        className="offcanvas offcanvas-start show app-mobile-sidebar"
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobileSidebarLabel"
        style={{ visibility: 'visible' }}
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title fw-bold" id="mobileSidebarLabel">
            Аудитория
          </h5>
          <button
            type="button"
            className="btn btn-link p-0"
            style={{ color: 'var(--text-primary)' }}
            aria-label="Close"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <div className="offcanvas-body">
          <ul className="nav flex-column gap-2">
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
              <li key={to} className="nav-item">
                <NavLink
                  to={to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `sidebar-link ${isActive ? 'active' : ''}`
                  }
                >
                  <Icon size={18} />
                  <span>{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
