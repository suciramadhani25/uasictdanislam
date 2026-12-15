import { Link, useOutletContext } from 'react-router';
import type { DashboardOutletContext } from '../components/layout/DashboardLayout';
import { Button, Card } from '../components/ui';
import { useData } from '../contexts/DataContext';
import { formatKegiatanTanggalTanpaHari } from '../data/mockData';

export function PengurusKelolaKegiatanPage() {
  const { kegiatan } = useData();
  const outletContext = useOutletContext<DashboardOutletContext | undefined>();
  const basePath = outletContext?.basePath ?? '/pengurus';

  return (
    <div>
      <header>
        <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-[var(--am-text-title)]">
          Kelola Kegiatan
        </h1>
      </header>

      {/* Light green info box */}
      <div className="mt-5 rounded-[14px] bg-[var(--am-pastel)] border border-[#DCECE3] px-6 py-5 sm:px-7 sm:py-6">
        <p className="text-[14px] text-[var(--am-text-title)]">
          Tambah, ubah, dan hapus agenda sesuai kewenangan.
        </p>
      </div>

      {/* Add button */}
      <div className="mt-5">
        <Link to={`${basePath}/kelola-kegiatan/tambah`} className="block sm:inline-block">
          <Button
            variant="secondary"
            size="md"
            className="w-full sm:w-auto sm:min-w-[196px] h-[44px] font-semibold"
          >
            + Tambah Kegiatan
          </Button>
        </Link>
      </div>

      {/* Kegiatan list card */}
      <Card padding="none" className="mt-5 px-6 py-5 sm:px-7 sm:py-6">
        <h2 className="text-[18px] font-bold text-[var(--am-text-title)]">
          Daftar Kegiatan
        </h2>

        {kegiatan.length === 0 ? (
          <p className="mt-4 text-[14px] text-[var(--am-text-secondary)]">
            Belum ada kegiatan
          </p>
        ) : (
          <div className="mt-3 divide-y divide-[var(--am-border)]">
            {kegiatan.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-4 py-4 first:pt-2 last:pb-1"
              >
                <div className="min-w-0">
                  <p className="text-[15.5px] font-bold text-[var(--am-text-title)] break-words">
                    {item.judul}
                  </p>
                  <p className="mt-1 text-[13px] text-[var(--am-text-secondary)] tabular-nums">
                    {formatKegiatanTanggalTanpaHari(item.jadwal)}
                  </p>
                </div>

                <Link
                  to={`${basePath}/kelola-kegiatan/${item.id}/edit`}
                  className="shrink-0 text-[13px] font-bold text-[var(--am-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--am-primary)] rounded"
                >
                  Edit
                </Link>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
