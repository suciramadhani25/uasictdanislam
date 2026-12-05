import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router';
import {
  CalendarDays,
  HandHeart,
  Home,
  LogIn,
  LogOut,
  Megaphone,
  Menu,
  User,
  X,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../ui';

interface NavItem {
  to: string;
  label: string;
  icon: typeof Home;
  end?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { to: '/jamaah/dashboard', label: 'Dashboard', icon: Home, end: true },
  { to: '/kegiatan', label: 'Kegiatan', icon: CalendarDays },
  { to: '/pengumuman', label: 'Pengumuman', icon: Megaphone },
  { to: '/layanan', label: 'Layanan Jamaah', icon: HandHeart },
  { to: '/profil', label: 'Profil Akun', icon: User },
];

export function AppLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    showToast({
      title: 'Berhasil keluar',
      description: 'Sesi akun Anda telah diakhiri.',
      variant: 'info',
    });
    navigate('/');
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between px-4 py-6 text-white">
      <div className="space-y-8">
        <div className="flex items-center justify-between px-2">
          <NavLink
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 whitespace-nowrap"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[var(--am-primary)] text-white">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M12 3c-2.5 2.2-5 4.2-5 7v2h10v-2c0-2.8-2.5-4.8-5-7Z" />
                <path d="M4 21V12h16v9" />
                <path d="M9 21v-4a3 3 0 0 1 6 0v4" />
                <path d="M2 21h20" />
              </svg>
            </div>
            <div className="min-w-0">
              <p className="text-base font-bold tracking-tight text-white leading-tight">
                AmanahMasjid
              </p>
              <p className="text-xs text-white/70 truncate">Masjid Al-Amanah</p>
            </div>
          </NavLink>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Tutup menu navigasi"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] text-white/80 hover:bg-white/10 hover:text-white lg:hidden cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Navigasi utama" className="space-y-1.5">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                [
                  'flex items-center gap-3 rounded-[10px] px-3.5 py-2.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap',
                  isActive
                    ? 'bg-[var(--am-primary)] text-white'
                    : 'text-white/80 hover:bg-white/10 hover:text-white',
                ].join(' ')
              }
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="border-t border-white/15 pt-4 space-y-3">
        {isAuthenticated && user ? (
          <div className="space-y-3 px-2">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">{user.name}</p>
              <p className="text-xs text-white/70 truncate">
                {user.role} · {user.email}
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-white/10 px-3 py-2 text-xs font-medium text-white hover:bg-white/15 transition-colors cursor-pointer whitespace-nowrap"
            >
              <LogOut className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Keluar</span>
            </button>
          </div>
        ) : (
          <div className="space-y-2 px-1">
            <NavLink
              to="/masuk"
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--am-primary)] px-3 py-2.5 text-sm font-medium text-white hover:bg-[var(--am-primary-hover)] transition-colors whitespace-nowrap"
            >
              <LogIn className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Masuk Akun</span>
            </NavLink>
            <NavLink
              to="/daftar"
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full items-center justify-center rounded-[10px] px-3 py-2 text-xs font-medium text-white/80 hover:bg-white/10 hover:text-white transition-colors whitespace-nowrap"
            >
              Daftar Akun Baru
            </NavLink>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--am-bg-page)] text-[var(--am-text-title)] flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between bg-[var(--am-sidebar)] px-4 py-3 text-white lg:hidden">
        <NavLink to="/" className="flex items-center gap-2.5 whitespace-nowrap">
          <div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[var(--am-primary)] text-white">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M12 3c-2.5 2.2-5 4.2-5 7v2h10v-2c0-2.8-2.5-4.8-5-7Z" />
              <path d="M4 21V12h16v9" />
              <path d="M9 21v-4a3 3 0 0 1 6 0v4" />
              <path d="M2 21h20" />
            </svg>
          </div>
          <span className="text-sm font-bold tracking-tight">AmanahMasjid</span>
        </NavLink>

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
            className="fixed inset-0 bg-black/40"
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-50 w-[264px] max-w-[82vw] bg-[var(--am-sidebar)]">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block lg:w-[264px] lg:shrink-0 bg-[var(--am-sidebar)] lg:sticky lg:top-0 lg:h-screen">
        {sidebarContent}
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-8 sm:py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
