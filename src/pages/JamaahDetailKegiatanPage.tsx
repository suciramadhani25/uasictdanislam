import { Link, useOutletContext, useParams } from 'react-router';
import type { DashboardOutletContext } from '../components/layout/DashboardLayout';
import { KegiatanImage } from '../components/kegiatan/KegiatanImage';
import { Button, Card } from '../components/ui';
import { useData } from '../contexts/DataContext';
import { formatKegiatanTanggal, formatKegiatanWaktu } from '../data/mockData';

export function JamaahDetailKegiatanPage() {
  const { id } = useParams<{ id: string }>();
  const { kegiatan: kegiatanList } = useData();
  const outletContext = useOutletContext<DashboardOutletContext | undefined>();
  const basePath = outletContext?.basePath ?? '/jamaah';
  const kegiatan = kegiatanList.find((item) => item.id === id);

  return (
    <div>
      <header>
        <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-[var(--am-text-title)]">
          Detail Kegiatan
        </h1>
      </header>

      {!kegiatan ? (
        <div className="mt-5 space-y-6">
          <Card padding="none" className="px-6 py-6">
            <h2 className="text-[17px] font-bold text-[var(--am-text-title)]">
              Kegiatan tidak ditemukan
            </h2>
            <p className="mt-1.5 text-[14px] text-[var(--am-text-secondary)]">
              Data kegiatan yang Anda cari tidak tersedia atau tidak valid.
            </p>
          </Card>

          <div>
            <Link to={`${basePath}/kegiatan`} className="inline-block">
              <Button variant="primary" size="md" className="min-w-[216px] h-[44px] font-semibold">
                Kembali ke Kegiatan
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-5">
          <KegiatanImage
            src={kegiatan.foto}
            alt={kegiatan.judul}
            className="w-full h-[240px] rounded-[14px]"
          />

          <div className="mt-5">
            <h2 className="text-[22px] sm:text-[24px] font-bold tracking-[-0.015em] text-[var(--am-text-title)]">
              {kegiatan.judul}
            </h2>
            <p className="mt-1 text-[14px] text-[var(--am-text-secondary)] tabular-nums">
              {formatKegiatanTanggal(kegiatan.jadwal)} ·{' '}
              {formatKegiatanWaktu(kegiatan.jadwal, kegiatan.jamSelesai)}
            </p>
          </div>

          <Card padding="none" className="mt-5 min-h-[126px] px-6 py-5">
            <h3 className="text-[14.5px] font-bold text-[var(--am-text-title)]">
              Lokasi: {kegiatan.lokasi}
            </h3>
            <p className="mt-2.5 text-[13.5px] leading-relaxed text-[var(--am-text-secondary)]">
              {kegiatan.deskripsi}
            </p>
          </Card>

          <div className="mt-6">
            <Link to={`${basePath}/kegiatan`} className="inline-block">
              <Button variant="primary" size="md" className="min-w-[216px] h-[44px] font-semibold">
                Kembali ke Kegiatan
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
