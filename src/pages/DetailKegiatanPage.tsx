import { Link, useParams } from 'react-router';
import { KegiatanImage } from '../components/kegiatan/KegiatanImage';
import { Button, Card } from '../components/ui';
import { useData } from '../contexts/DataContext';
import { formatKegiatanTanggal, formatKegiatanWaktu } from '../data/mockData';

export function DetailKegiatanPage() {
  const { id } = useParams<{ id: string }>();
  const { kegiatan: kegiatanList } = useData();
  const kegiatan = kegiatanList.find((item) => item.id === id);

  return (
    <div className="mx-auto max-w-[1200px] px-6 sm:px-10 pt-9 pb-16 sm:pt-11 sm:pb-20">
      <header>
        <h1 className="text-[32px] sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.15] text-[var(--am-text-title)]">
          Detail Kegiatan
        </h1>
        <p className="mt-2 text-[15px] text-[var(--am-text-secondary)]">
          Informasi lengkap kegiatan Masjid Al-Amanah.
        </p>
      </header>

      {!kegiatan ? (
        <div className="mt-9 space-y-6">
          <Card padding="none" className="px-6 py-6 sm:px-7 sm:py-7">
            <h2 className="text-[18px] font-bold text-[var(--am-text-title)]">
              Kegiatan tidak ditemukan
            </h2>
            <p className="mt-2 text-[14px] text-[var(--am-text-secondary)]">
              Data kegiatan yang Anda cari tidak tersedia atau tidak valid.
            </p>
          </Card>

          <div>
            <Link to="/kegiatan" className="inline-block">
              <Button variant="primary" size="md" className="min-w-[196px] h-[44px]">
                Kembali ke Kegiatan
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-9">
          <KegiatanImage
            src={kegiatan.foto}
            alt={kegiatan.judul}
            className="w-full h-[200px] rounded-[14px]"
          />

          <div className="mt-5">
            <h2 className="text-[22px] sm:text-[24px] font-bold tracking-[-0.015em] text-[var(--am-text-title)]">
              {kegiatan.judul}
            </h2>
            <p className="mt-1 text-[14px] text-[var(--am-text-secondary)] tabular-nums">
              {formatKegiatanTanggal(kegiatan.jadwal)} •{' '}
              {formatKegiatanWaktu(kegiatan.jadwal, kegiatan.jamSelesai)}
            </p>
          </div>

          <Card padding="none" className="mt-6 min-h-[144px] px-6 py-5 sm:px-7 sm:py-6">
            <h3 className="text-[15px] font-bold text-[var(--am-text-title)]">
              Lokasi: {kegiatan.lokasi}
            </h3>
            <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--am-text-secondary)]">
              {kegiatan.deskripsi}
            </p>
          </Card>

          <div className="mt-6">
            <Link to="/kegiatan" className="inline-block">
              <Button variant="primary" size="md" className="min-w-[196px] h-[44px]">
                Kembali ke Kegiatan
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
