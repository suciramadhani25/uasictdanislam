import { Link, useOutletContext } from 'react-router';
import type { DashboardOutletContext } from '../components/layout/DashboardLayout';
import { Button, Card } from '../components/ui';
import { useAuth } from '../contexts/AuthContext';

export function JamaahLihatDataPage() {
  const { user } = useAuth();
  const outletContext = useOutletContext<DashboardOutletContext | undefined>();
  const basePath = outletContext?.basePath ?? '/jamaah';

  const dataRows = [
    { label: 'Nama', value: user?.name?.trim() || '-' },
    { label: 'Email', value: user?.email?.trim() || '-' },
    {
      label: 'Peran',
      value:
        user?.role ||
        (basePath === '/admin'
          ? 'Admin'
          : basePath === '/pengurus'
            ? 'Pengurus'
            : 'Jamaah'),
    },
    {
      label: 'Nomor telepon',
      value: user?.phone?.trim() ? user.phone : 'Tidak diisi (opsional)',
    },
    {
      label: 'Alamat',
      value: user?.address?.trim() ? user.address : 'Tidak diisi (opsional)',
    },
  ];

  return (
    <div>
      <header>
        <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-[var(--am-text-title)]">
          Lihat Data Saya
        </h1>
      </header>

      <Card
        padding="none"
        className="mt-5 px-6 py-2 sm:px-7 divide-y divide-[var(--am-border)]"
      >
        {dataRows.map((row) => (
          <div key={row.label} className="py-4">
            <p className="text-[12px] text-[var(--am-text-secondary)]">{row.label}</p>
            <p className="mt-1 text-[14.5px] font-bold text-[var(--am-text-title)] break-words">
              {row.value}
            </p>
          </div>
        ))}
      </Card>

      <div className="mt-5">
        <Link to={`${basePath}/privasi/ekspor`} className="inline-block">
          <Button
            variant="primary"
            size="md"
            className="min-w-[208px] h-[44px] font-semibold"
          >
            Ekspor Data Saya
          </Button>
        </Link>
      </div>
    </div>
  );
}
