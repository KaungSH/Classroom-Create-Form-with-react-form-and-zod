import { NavLink } from 'react-router-dom';
import {
  Archive,
  Calendar,
  CheckSquare,
  Home,
  PlusCircle,
  Settings,
} from 'lucide-react';

const SIDEBAR_LINKS = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/classrooms/create', label: 'Create classroom', icon: PlusCircle },
  { to: '/assignments/calender', label: 'Calendar', icon: Calendar },
  { to: '/assignments/todo', label: 'To-do', icon: CheckSquare },
  { to: '/classrooms/archived', label: 'Archived classes', icon: Archive },
  { to: '/users/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="app-sidebar">
      <div className="sidebar-section-title">Menu</div>
      <nav className="nav flex-column">
        {SIDEBAR_LINKS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
