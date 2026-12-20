import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import MobileSidebar from './MobileSidebar';
import Sidebar from './Sidebar';

function resolvePageTitle(pathname: string): string {
  if (pathname === '/home') return 'Home';
  if (pathname === '/classrooms/create') return 'Create classroom';
  if (pathname === '/assignments/calender') return 'Calendar';
  if (pathname === '/assignments/todo') return 'To-do';
  if (pathname === '/assignments/toreview') return 'To review';
  if (pathname === '/classrooms/archived') return 'Archived classes';
  if (pathname === '/users/settings') return 'Settings';
  if (pathname === '/classroomnew') return 'New classroom';
  return '';
}

export default function Layout() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const pageTitle = resolvePageTitle(pathname);

  useEffect(() => {
    document.body.classList.add('app-body');
    return () => {
      document.body.classList.remove('app-body');
    };
  }, []);

  useEffect(() => {
    document.title = pageTitle ? `Аудитория | ${pageTitle}` : 'Аудитория';
  }, [pageTitle]);

  return (
    <>
      <Header
        pageTitle={pageTitle}
        onOpenMobileSidebar={() => setMobileOpen(true)}
      />

      <MobileSidebar
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <div className="container-fluid app-content-wrapper px-0">
        <div className="row app-layout-row">
          <div className="col-lg-2 d-none d-lg-block app-sidebar-column">
            <Sidebar />
          </div>

          <main className="col-12 col-lg-10 app-main-content">
            <Outlet />
          </main>
        </div>
      </div>

      <footer className="app-footer">
        <p>&copy; {new Date().getFullYear()} Аудитория. All rights reserved.</p>
      </footer>
    </>
  );
}
