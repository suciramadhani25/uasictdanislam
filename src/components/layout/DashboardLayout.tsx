import { useEffect, useState } from 'react';
import { Link, NavLink, Navigate, Outlet, useNavigate } from 'react-router';
import { LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import type { UserRole } from '../../data/mockData';
import { AmanahMasjidLogo } from '../brand/AmanahMasjidLogo';
import { useToast } from '../ui';

export interface DashboardNavItem {
  to: string;
  label: string;
}

export type DashboardBasePath = '/jamaah' | '/pengurus' | '/admin';

export interface DashboardOutletContext {
  basePath: DashboardBasePath;
  skipAuthRedirect: () => void;
}

export interface DashboardLayoutProps {
  allowedRole: UserRole;
  basePath: DashboardBasePath;
  navItems: DashboardNavItem[];
  homePath: string;
  roleLabel?: string;
}

function getRoleDashboardPath(role?: UserRole): string {
  if (role === 'Admin') {
    return '/admin/dashboard';
  }
  if (role === 'Pengurus') {
    return '/pengurus/dashboard';
  }
  if (role === 'Jamaah') {
    return '/jamaah/dashboard';
  }
  return '/masuk';
}

export function DashboardLayout({
  allowedRole,
  basePath,
  navItems,
  homePath,
  roleLabel,
}: DashboardLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLogout = () => {
    setIsLoggingOut(true);
    setMobileMenuOpen(false);
    logout();
    showToast({
      title: 'Berhasil keluar',
      description: 'Sesi akun Anda telah diakhiri.',
      variant: 'info',
    });
    navigate('/', { replace: true });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[var(--am-bg-page)]" aria-busy="true" />
    );
  }

  if (!isAuthenticated || !user) {
    if (isLoggingOut) {
      return null;
    }
    return <Navigate to="/masuk" replace />;
  }

  if (user.role !== allowedRole) {
    return <Navigate to={getRoleDashboardPath(user.role)} replace />;
  }

  const resolvedRoleLabel = roleLabel ?? user.role ?? allowedRole;

  const sidebarContent = (
    <div className="flex min-h-full flex-col justify-between px-4 py-6 text-white">
      <div>
        {/* Brand header */}
        <div className="flex items-center justify-between px-2">
          <Link
            to={homePath}
            onClick={() => setMobileMenuOpen(false)}
            className="whitespace-nowrap"
          >
            <AmanahMasjidLogo
              size="md"
              variant="dark"
              subtitle="DIGITAL AMANAH"
            />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Tutup menu navigasi"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] text-white/80 hover:bg-white/10 hover:text-white lg:hidden cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Menu section */}
        <div className="mt-8">
          <p className="px-3.5 mb-2.5 text-[10.5px] font-semibold tracking-[0.08em] uppercase text-white/45">
            MENU UTAMA
          </p>
          <nav aria-label={`Menu utama ${resolvedRoleLabel.toLowerCase()}`} className="space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  [
                    'block rounded-[10px] px-3.5 py-2.5 text-[14px] transition-colors duration-150 whitespace-nowrap',
                    isActive
                      ? 'bg-[var(--am-primary)] font-semibold text-white'
                      : 'font-normal text-white/80 hover:bg-white/10 hover:text-white',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      {/* Bottom footer info & logout */}
      <div className="border-t border-white/15 pt-4 space-y-3.5">
        <div className="px-2">
          <p className="text-[13.5px] font-semibold text-white">Masjid Al-Amanah</p>
          <p className="mt-0.5 text-[11.5px] text-white/60">Sistem Informasi Masjid</p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-white/10 px-3.5 py-2.5 text-[13.5px] font-medium text-white hover:bg-white/15 transition-colors cursor-pointer whitespace-nowrap"
        >
          <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Keluar</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--am-bg-page)] text-[var(--am-text-title)] flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between bg-[var(--am-sidebar)] px-4 py-3 text-white lg:hidden">
        <Link to={homePath} className="whitespace-nowrap">
          <AmanahMasjidLogo size="sm" variant="dark" />
        </Link>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Buka menu navigasi"
          className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/45"
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside
            aria-label="Menu navigasi seluler"
            className="relative z-50 w-[256px] max-w-[82vw] bg-[var(--am-sidebar)] overflow-y-auto"
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block lg:w-[252px] lg:shrink-0 bg-[var(--am-sidebar)] lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto">
        {sidebarContent}
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="border-b border-[var(--am-border)] bg-[var(--am-bg-page)]">
          <div className="mx-auto flex h-12 max-w-[1120px] items-center justify-between px-6 sm:px-10">
            <p className="text-[11px] font-medium tracking-[0.04em] uppercase text-[var(--am-text-secondary)] truncate">
              MASJID AL-AMANAH / SISTEM INFORMASI MASJID
            </p>
            <span className="text-[13px] font-bold text-[var(--am-primary)] shrink-0 ml-4">
              {resolvedRoleLabel}
            </span>
          </div>
        </div>

        <main className="flex-1">
          <div className="mx-auto max-w-[1120px] px-6 py-7 sm:px-10 sm:py-8">
            <Outlet
              context={
                {
                  basePath,
                  skipAuthRedirect: () => setIsLoggingOut(true),
                } satisfies DashboardOutletContext
              }
            />
          </div>
        </main>
      </div>
    </div>
  );
}
