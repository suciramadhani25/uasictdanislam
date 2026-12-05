import { Link, useNavigate, useOutletContext } from 'react-router';
import { ChevronRight } from 'lucide-react';
import type { DashboardOutletContext } from '../components/layout/DashboardLayout';
import { Badge, Card, useToast } from '../components/ui';
import { useAuth } from '../contexts/AuthContext';

export function JamaahProfilPage() {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const outletContext = useOutletContext<DashboardOutletContext | undefined>();
  const basePath = outletContext?.basePath ?? '/jamaah';
  const isAdmin = basePath === '/admin';
  const isPengurus = basePath === '/pengurus';

  const initial = isAdmin
    ? 'A'
    : isPengurus
      ? 'P'
      : (user?.name?.trim().charAt(0) || 'J').toUpperCase();

  const handleLogout = () => {
    logout();
    showToast({
      title: 'Berhasil keluar',
      description: 'Anda telah keluar dari akun AmanahMasjid.',
      variant: 'info',
    });
    navigate('/masuk', { replace: true });
  };

  return (
    <div>
      <header>
        <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-[var(--am-text-title)]">
          Profil Saya
        </h1>
        <p className="mt-1 text-[14px] text-[var(--am-text-secondary)]">
          {isAdmin
            ? 'Informasi akun administrator dan privasi pribadi'
            : isPengurus
              ? 'Informasi akun pengurus dan privasi pribadi'
              : 'Informasi akun dan pengaturan pribadi Anda'}
        </p>
      </header>

      {/* Profile Summary Card */}
      <Card padding="none" className="mt-6 px-6 py-6 sm:px-7 sm:py-6">
        <div className="flex items-center gap-5">
          <div
            aria-hidden="true"
            className="flex h-[70px] w-[70px] shrink-0 items-center justify-center rounded-[14px] bg-[var(--am-pastel)] text-[24px] font-bold text-[var(--am-primary)]"
          >
            {initial}
          </div>

          <div className="min-w-0">
            <h2 className="text-[21px] font-bold text-[var(--am-text-title)] leading-snug truncate">
              {user?.name ?? 'Jamaah'}
            </h2>
            <p className="mt-0.5 text-[13.5px] text-[var(--am-text-secondary)] truncate">
              {user?.email ?? ''}
            </p>
            <div className="mt-2.5">
              <Badge
                variant="default"
                className="rounded-full px-5 py-1 text-[11.5px] font-bold text-[var(--am-text-title)]"
              >
                {user?.role ?? (isAdmin ? 'Admin' : isPengurus ? 'Pengurus' : 'Jamaah')}
              </Badge>
            </div>
          </div>
        </div>

        <p className="mt-4 text-[12px] text-[var(--am-text-secondary)]">
          Akun aktif · Data demonstrasi
        </p>
      </Card>

      {/* Pengaturan Akun */}
      <section className="mt-7">
        <h3 className="text-[19px] font-bold text-[var(--am-text-title)]">
          Pengaturan Akun
        </h3>
        <p className="mt-1 text-[13.5px] text-[var(--am-text-secondary)]">
          Pilih menu untuk mengelola akun Anda
        </p>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            to={`${basePath}/profil/edit`}
            className="block group focus-visible:outline-none"
          >
            <Card
              padding="none"
              className="px-6 py-5 flex items-center justify-between gap-4 transition-colors duration-150 group-hover:border-[var(--am-primary)]/45 group-focus-visible:ring-2 group-focus-visible:ring-[var(--am-primary)]"
            >
              <div className="min-w-0">
                <h4 className="text-[16px] font-bold text-[var(--am-text-title)]">
                  Edit Profil
                </h4>
                <p className="mt-1 text-[13px] text-[var(--am-text-secondary)]">
                  Perbarui nama dan data kontak
                </p>
              </div>
              <ChevronRight
                className="h-4 w-4 shrink-0 text-[var(--am-primary)] transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Card>
          </Link>

          <Link
            to={`${basePath}/privasi`}
            className="block group focus-visible:outline-none"
          >
            <Card
              padding="none"
              className="px-6 py-5 flex items-center justify-between gap-4 transition-colors duration-150 group-hover:border-[var(--am-primary)]/45 group-focus-visible:ring-2 group-focus-visible:ring-[var(--am-primary)]"
            >
              <div className="min-w-0">
                <h4 className="text-[16px] font-bold text-[var(--am-text-title)]">
                  Privasi & Data Saya
                </h4>
                <p className="mt-1 text-[13px] text-[var(--am-text-secondary)]">
                  Lihat, ekspor, atau hapus data sendiri
                </p>
              </div>
              <ChevronRight
                className="h-4 w-4 shrink-0 text-[var(--am-primary)] transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Card>
          </Link>

          <Link
            to={`${basePath}/profil/pengaturan`}
            className="block group focus-visible:outline-none"
          >
            <Card
              padding="none"
              className="px-6 py-5 flex items-center justify-between gap-4 transition-colors duration-150 group-hover:border-[var(--am-primary)]/45 group-focus-visible:ring-2 group-focus-visible:ring-[var(--am-primary)]"
            >
              <div className="min-w-0">
                <h4 className="text-[16px] font-bold text-[var(--am-text-title)]">
                  Pengaturan Akun
                </h4>
                <p className="mt-1 text-[13px] text-[var(--am-text-secondary)]">
                  Persetujuan serta informasi akun
                </p>
              </div>
              <ChevronRight
                className="h-4 w-4 shrink-0 text-[var(--am-primary)] transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Card>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="block w-full text-left group focus-visible:outline-none cursor-pointer"
          >
            <Card
              padding="none"
              className="px-6 py-5 flex items-center justify-between gap-4 transition-colors duration-150 group-hover:border-[var(--am-primary)]/45 group-focus-visible:ring-2 group-focus-visible:ring-[var(--am-primary)]"
            >
              <div className="min-w-0">
                <h4 className="text-[16px] font-bold text-[var(--am-text-title)]">
                  Keluar Akun
                </h4>
                <p className="mt-1 text-[13px] text-[var(--am-text-secondary)]">
                  Kembali ke halaman login
                </p>
              </div>
              <ChevronRight
                className="h-4 w-4 shrink-0 text-[var(--am-primary)] transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Card>
          </button>
        </div>
      </section>

      {/* Bottom RBAC Info Box */}
      <div className="mt-6 rounded-[14px] bg-[var(--am-pastel)] border border-[#DCECE3] px-6 py-5">
        <h4 className="text-[15.5px] font-bold text-[var(--am-text-title)]">
          Akses berdasarkan peran (RBAC)
        </h4>
        <p className="mt-1.5 text-[13px] text-[var(--am-text-secondary)]">
          Data pengguna lain tetap dibatasi sesuai kewenangan akun.
        </p>
      </div>
    </div>
  );
}
