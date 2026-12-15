import { Link } from 'react-router';
import { ChevronRight } from 'lucide-react';
import { Badge, Button, Card } from '../components/ui';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';

export function JamaahDashboardPage() {
  const { user } = useAuth();
  const { kegiatan, jamaahPengumuman } = useData();

  const totalKegiatan = String(kegiatan.length).padStart(2, '0');
  const totalPengumuman = String(jamaahPengumuman.length).padStart(2, '0');

  const infoCards = [
    {
      title: 'Kegiatan Terjadwal',
      subtitle: `${totalKegiatan} kegiatan`,
      to: '/jamaah/kegiatan',
    },
    {
      title: 'Pengumuman Baru',
      subtitle: `${totalPengumuman} pengumuman`,
      to: '/jamaah/pengumuman',
    },
    {
      title: 'Privasi Data',
      subtitle: 'Hak data Anda',
      to: '/jamaah/privasi',
    },
  ];

  return (
    <div>
      <header>
        <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-[var(--am-text-title)]">
          Dashboard Jamaah
        </h1>
        <p className="mt-1 text-[14px] text-[var(--am-text-secondary)]">
          Ringkasan informasi dan kegiatan masjid
        </p>
      </header>

      {/* Welcome Card */}
      <Card padding="none" className="mt-6 px-6 py-6 sm:px-7 sm:py-7">
        <Badge
          variant="default"
          className="rounded-full px-3 py-1 text-[10.5px] font-semibold tracking-[0.06em] uppercase text-[var(--am-text-title)]"
        >
          ASSALAMUALAIKUM
        </Badge>
        <h2 className="mt-3.5 text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] text-[var(--am-text-title)] break-words">
          Selamat datang, {user?.name ?? 'Jamaah'}!
        </h2>
        <p className="mt-2 text-[14px] text-[var(--am-text-secondary)]">
          Temukan layanan dan informasi masjid dengan privasi terjaga.
        </p>
      </Card>

      {/* Informasi utama */}
      <section className="mt-7">
        <h3 className="text-[19px] font-bold text-[var(--am-text-title)] mb-4">
          Informasi utama
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {infoCards.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="block group focus-visible:outline-none"
            >
              <Card
                padding="none"
                className="min-h-[136px] px-6 py-5 flex flex-col justify-between transition-colors duration-150 group-hover:border-[var(--am-primary)]/45 group-focus-visible:ring-2 group-focus-visible:ring-[var(--am-primary)]"
              >
                <div>
                  <h4 className="text-[16px] font-bold text-[var(--am-text-title)]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-[13.5px] text-[var(--am-text-secondary)] tabular-nums">
                    {item.subtitle}
                  </p>
                </div>

                <div className="mt-5 flex justify-end">
                  <ChevronRight
                    className="h-4 w-4 text-[var(--am-primary)] transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Akses akun */}
      <section className="mt-7">
        <h3 className="text-[19px] font-bold text-[var(--am-text-title)] mb-4">
          Akses akun
        </h3>

        <div className="flex flex-wrap items-center gap-3.5">
          <Link to="/jamaah/profil">
            <Button
              variant="secondary"
              size="md"
              className="min-w-[196px] h-[44px] font-semibold"
            >
              Profil Saya
            </Button>
          </Link>
          <Link to="/jamaah/privasi">
            <Button
              variant="primary"
              size="md"
              className="min-w-[196px] h-[44px] font-semibold"
            >
              Privasi & Data
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
