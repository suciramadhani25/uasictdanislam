import { Link } from 'react-router';
import { ChevronRight } from 'lucide-react';
import { KegiatanImage } from '../components/kegiatan/KegiatanImage';
import { Card } from '../components/ui';
import { useData } from '../contexts/DataContext';
import { formatKegiatanTanggal, formatKegiatanWaktu } from '../data/mockData';

export function KegiatanPage() {
  const { kegiatan } = useData();
  return (
    <div className="mx-auto max-w-[1200px] px-6 sm:px-10 pt-9 pb-16 sm:pt-11 sm:pb-20">
      <header>
        <h1 className="text-[32px] sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.15] text-[var(--am-text-title)]">
          Kegiatan Masjid
        </h1>
        <p className="mt-2 text-[15px] text-[var(--am-text-secondary)]">
          Agenda kajian dan kegiatan yang dapat dilihat tanpa login.
        </p>
      </header>

      <section aria-label="Daftar kegiatan masjid" className="mt-9 space-y-4">
        {kegiatan.length === 0 ? (
          <Card padding="none" className="px-6 py-8 text-center">
            <p className="text-[15px] font-semibold text-[var(--am-text-title)]">
              Belum ada kegiatan
            </p>
            <p className="mt-1 text-[13px] text-[var(--am-text-secondary)]">
              Agenda kegiatan masjid akan ditampilkan di sini.
            </p>
          </Card>
        ) : (
          kegiatan.map((item) => (
            <Link
              key={item.id}
              to={`/kegiatan/${item.id}`}
              className="block group focus-visible:outline-none"
            >
              <Card
                padding="none"
                className="px-4 py-4 sm:px-5 sm:py-4.5 flex items-center justify-between gap-4 transition-colors duration-150 group-hover:border-[var(--am-primary)]/45 group-focus-visible:ring-2 group-focus-visible:ring-[var(--am-primary)]"
              >
                <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                  <KegiatanImage
                    src={item.foto}
                    alt={item.judul}
                    lazy
                    className="w-[76px] h-[76px] sm:w-[86px] sm:h-[86px] rounded-[12px] shrink-0"
                  />

                  <div className="min-w-0">
                    <h2 className="text-[17px] font-bold text-[var(--am-text-title)] leading-snug">
                      {item.judul}
                    </h2>
                    <p className="mt-1 text-[13px] text-[var(--am-text-secondary)] tabular-nums">
                      {formatKegiatanTanggal(item.jadwal)} •{' '}
                      {formatKegiatanWaktu(item.jadwal, item.jamSelesai)}
                    </p>
                    <p className="mt-0.5 text-[13px] text-[var(--am-text-secondary)]">
                      {item.lokasi}
                    </p>
                  </div>
                </div>

                <ChevronRight
                  className="h-5 w-5 shrink-0 text-[var(--am-primary)] transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Card>
            </Link>
          ))
        )}
      </section>
    </div>
  );
}
