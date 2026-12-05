import { Link } from 'react-router';
import { HeroImage } from '../components/landing/HeroImage';
import { Badge, Button, Card } from '../components/ui';

interface InfoCardItem {
  title: string;
  description: string;
}

const INFO_ITEMS: InfoCardItem[] = [
  {
    title: 'Agenda Kajian',
    description: 'Jadwal dan lokasi kegiatan',
  },
  {
    title: 'Pengumuman',
    description: 'Informasi resmi dari pengurus',
  },
  {
    title: 'Privasi Terjaga',
    description: 'Data Anda di bawah kendali Anda',
  },
];

export function LandingPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 sm:px-10 pt-10 pb-16 sm:pt-12 sm:pb-20">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-6 pt-2 sm:pt-5">
          <Badge
            variant="default"
            className="rounded-full px-3.5 py-1 text-[11px] font-semibold tracking-[0.06em] uppercase text-[var(--am-text-title)]"
          >
            PRIVACY BY DESIGN
          </Badge>

          <h1 className="mt-4 text-[36px] sm:text-[44px] font-bold tracking-[-0.025em] leading-[1.15] text-[var(--am-text-title)]">
            Masjid Al-Amanah
          </h1>

          <p className="mt-3.5 max-w-[440px] text-[17px] sm:text-[18px] leading-[1.6] text-[var(--am-text-secondary)]">
            Informasi masjid yang mudah diakses, dengan privasi jamaah tetap terjaga.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Link to="/kegiatan">
              <Button variant="primary" size="md" className="min-w-[172px] h-[44px]">
                Lihat Kegiatan
              </Button>
            </Link>
            <Link to="/daftar">
              <Button variant="secondary" size="md" className="min-w-[172px] h-[44px]">
                Daftar Jamaah
              </Button>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <HeroImage />
        </div>
      </section>

      {/* Informasi untuk jamaah */}
      <section className="mt-14 sm:mt-16">
        <h2 className="text-[20px] sm:text-[22px] font-bold tracking-[-0.015em] text-[var(--am-text-title)] mb-5">
          Informasi untuk jamaah
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {INFO_ITEMS.map((item) => (
            <Card
              key={item.title}
              padding="lg"
              className="min-h-[138px] flex flex-col justify-center"
            >
              <h3 className="text-[18px] font-bold text-[var(--am-text-title)]">
                {item.title}
              </h3>
              <p className="mt-2 text-[14px] text-[var(--am-text-secondary)]">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
