import { Outlet } from 'react-router';
import { PublicNavbar } from './PublicNavbar';

export function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--am-bg-page)] text-[var(--am-text-title)]">
      <PublicNavbar />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
