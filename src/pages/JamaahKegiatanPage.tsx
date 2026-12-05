import { useState } from 'react';
import { Link, useOutletContext } from 'react-router';
import type { DashboardOutletContext } from '../components/layout/DashboardLayout';
import { KegiatanImage } from '../components/kegiatan/KegiatanImage';
import { Card, FormField } from '../components/ui';
import { useData } from '../contexts/DataContext';
import {
  formatKegiatanLokasiSingkat,
  formatKegiatanTanggalSingkat,
} from '../data/mockData';

export function JamaahKegiatanPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const { kegiatan } = useData();
  const outletContext = useOutletContext<DashboardOutletContext | undefined>();
  const basePath = outletContext?.basePath ?? '/jamaah';

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredKegiatan = kegiatan.filter((item) =>
    item.judul.toLowerCase().includes(normalizedQuery)
  );

  return (
    <div>
      <header>
        <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-[var(--am-text-title)]">
          Kegiatan Masjid
        </h1>
        <p className="mt-1 text-[14px] text-[var(--am-text-secondary)]">
          Agenda dan kajian Masjid Al-Amanah
        </p>
      </header>

      <div className="mt-4 max-w-[540px]">
        <FormField
          label="Cari kegiatan"
          type="search"
          placeholder="Cari judul kajian atau agenda..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <section aria-label="Daftar kegiatan masjid" className="mt-6 space-y-4">
        {filteredKegiatan.length === 0 ? (
          <Card padding="none" className="px-6 py-8 text-center">
            <p className="text-[15px] font-semibold text-[var(--am-text-title)]">
              Tidak ada kegiatan ditemukan
            </p>
            <p className="mt-1 text-[13px] text-[var(--am-text-secondary)]">
              Coba gunakan kata kunci pencarian yang berbeda.
            </p>
          </Card>
        ) : (
          filteredKegiatan.map((item) => (
            <Link
              key={item.id}
              to={`${basePath}/kegiatan/${item.id}`}
              className="block group focus-visible:outline-none"
            >
              <Card
                padding="none"
                className="px-4 py-4 sm:px-5 sm:py-4.5 flex items-center gap-4 sm:gap-5 transition-colors duration-150 group-hover:border-[var(--am-primary)]/45 group-focus-visible:ring-2 group-focus-visible:ring-[var(--am-primary)]"
              >
                <KegiatanImage
                  src={item.foto}
                  alt={item.judul}
                  lazy
                  className="w-[62px] h-[62px] sm:w-[68px] sm:h-[68px] rounded-[12px] shrink-0"
                />

                <div className="min-w-0">
                  <h2 className="text-[17px] font-bold text-[var(--am-text-title)] leading-snug">
                    {item.judul}
                  </h2>
                  <p className="mt-1 text-[13px] text-[var(--am-text-secondary)] tabular-nums">
                    {formatKegiatanTanggalSingkat(item.jadwal)} ·{' '}
                    {formatKegiatanLokasiSingkat(item.lokasi)}
                  </p>
                </div>
              </Card>
            </Link>
          ))
        )}
      </section>
    </div>
  );
}
