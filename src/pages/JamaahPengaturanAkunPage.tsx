import { Link, useOutletContext } from 'react-router';
import type { DashboardOutletContext } from '../components/layout/DashboardLayout';
import { Badge, Button, Card } from '../components/ui';
import { useAuth } from '../contexts/AuthContext';

export function JamaahPengaturanAkunPage() {
  const { user } = useAuth();
  const outletContext = useOutletContext<DashboardOutletContext | undefined>();
  const basePath = outletContext?.basePath ?? '/jamaah';

  return (
    <div>
      <header>
        <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-[var(--am-text-title)]">
          Pengaturan Akun
        </h1>
      </header>

      <Card padding="none" className="mt-5 px-6 py-6 sm:px-7 sm:py-6">
        <h2 className="text-[18px] font-bold text-[var(--am-text-title)]">
          Pengaturan Akun
        </h2>
        <p className="mt-2.5 text-[13.5px] leading-relaxed text-[var(--am-text-secondary)]">
          Peran Anda ditentukan admin. Setiap perubahan akses harus diverifikasi oleh sistem.
        </p>

        <div className="mt-5">
          <Badge
            variant="default"
            className="rounded-full px-7 py-1 text-[12px] font-bold text-[var(--am-text-title)]"
          >
            {user?.role ??
              (basePath === '/admin'
                ? 'Admin'
                : basePath === '/pengurus'
                  ? 'Pengurus'
                  : 'Jamaah')}
          </Badge>
        </div>
      </Card>

      <div className="mt-5 flex flex-col gap-3 max-w-[232px]">
        <Link to={`${basePath}/privasi/persetujuan`} className="block">
          <Button
            variant="secondary"
            size="md"
            fullWidth
            className="h-[44px] font-semibold"
          >
            Riwayat Persetujuan
          </Button>
        </Link>
        <Link to={`${basePath}/profil`} className="block">
          <Button
            variant="secondary"
            size="md"
            fullWidth
            className="h-[44px] font-semibold"
          >
            Kembali ke Profil Saya
          </Button>
        </Link>
      </div>
    </div>
  );
}
