import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { AmanahMasjidLogo } from '../brand/AmanahMasjidLogo';
import { Button } from '../ui';

const PUBLIC_NAV_LINKS = [
  { to: '/kegiatan', label: 'Kegiatan' },
  { to: '/pengumuman', label: 'Pengumuman' },
];

export function PublicNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, user } = useAuth();

  const ctaTo = isAuthenticated
    ? user?.role === 'Admin'
      ? '/admin/dashboard'
      : user?.role === 'Pengurus'
        ? '/pengurus/dashboard'
        : '/jamaah/dashboard'
    : '/masuk';
  const ctaLabel = isAuthenticated ? 'Dashboard' : 'Masuk';

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-[var(--am-border)]">
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-6 sm:px-10">
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="whitespace-nowrap shrink-0"
        >
          <AmanahMasjidLogo size="sm" variant="light" />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-9">
          <nav aria-label="Navigasi publik" className="flex items-center gap-9">
            {PUBLIC_NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  [
                    'text-sm transition-colors duration-150 whitespace-nowrap shrink-0',
                    isActive
                      ? 'font-bold text-[var(--am-text-title)]'
                      : 'font-normal text-[var(--am-text-title)]/85 hover:text-[var(--am-text-title)]',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <Link to={ctaTo} className="shrink-0">
            <Button variant="primary" size="md" className="min-w-[144px] h-[42px]">
              {ctaLabel}
            </Button>
          </Link>
        </div>

        {/* Mobile hamburger button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] text-[var(--am-text-title)] hover:bg-[var(--am-pastel)] transition-colors md:hidden cursor-pointer"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className="border-t border-[var(--am-border)] bg-white px-6 py-4 md:hidden">
          <nav aria-label="Navigasi publik seluler" className="flex flex-col gap-1">
            {PUBLIC_NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  [
                    'rounded-[10px] px-3 py-2.5 text-sm transition-colors',
                    isActive
                      ? 'bg-[var(--am-pastel)] font-bold text-[var(--am-text-title)]'
                      : 'font-normal text-[var(--am-text-title)] hover:bg-[var(--am-bg-page)]',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-3 pt-3 border-t border-[var(--am-border)]">
            <Link
              to={ctaTo}
              onClick={() => setMobileMenuOpen(false)}
              className="block"
            >
              <Button variant="primary" size="md" fullWidth>
                {ctaLabel}
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
