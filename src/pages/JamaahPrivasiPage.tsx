import { Link, useOutletContext } from 'react-router';
import { ChevronRight } from 'lucide-react';
import type { DashboardOutletContext } from '../components/layout/DashboardLayout';
import { Card } from '../components/ui';

interface PrivasiMenuItem {
  title: string;
  description: string;
  to: string;
}

export function JamaahPrivasiPage() {
  const outletContext = useOutletContext<DashboardOutletContext | undefined>();
  const basePath = outletContext?.basePath ?? '/jamaah';

  const PRIVASI_MENU_ITEMS: PrivasiMenuItem[] = [
    {
      title: 'Lihat Data Saya',
      description: 'Periksa informasi yang tersimpan',
      to: `${basePath}/privasi/data`,
    },
    {
      title: 'Ekspor Data',
      description: 'Unduh salinan data pribadi',
      to: `${basePath}/privasi/ekspor`,
    },
    {
      title: 'Hapus Akun',
      description: 'Konfirmasi sebelum penghapusan',
      to: `${basePath}/privasi/hapus`,
    },
    {
      title: 'Riwayat Persetujuan',
      description: 'Lihat catatan persetujuan',
      to: `${basePath}/privasi/persetujuan`,
    },
  ];

  return (
    <div>
      <header>
        <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-[var(--am-text-title)]">
          Privasi & Data
        </h1>
      </header>

      {/* Green Protection Info Box */}
      <div className="mt-5 rounded-[14px] bg-[var(--am-pastel)] border border-[#DCECE3] px-6 py-5 sm:px-7 sm:py-6">
        <h2 className="text-[16px] font-bold text-[var(--am-text-title)]">
          Data Anda terlindungi
        </h2>
        <p className="mt-1.5 text-[13.5px] text-[var(--am-text-secondary)]">
          Anda dapat melihat, mengekspor, dan meminta penghapusan data pribadi milik sendiri.
        </p>
      </div>

      {/* Hak Data Anda */}
      <section className="mt-7">
        <h3 className="text-[19px] font-bold text-[var(--am-text-title)]">
          Hak Data Anda
        </h3>
        <p className="mt-1 text-[13.5px] text-[var(--am-text-secondary)]">
          Pengelolaan data sesuai prinsip Digital Amanah
        </p>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          {PRIVASI_MENU_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="block group focus-visible:outline-none"
            >
              <Card
                padding="none"
                className="px-6 py-5 flex items-center justify-between gap-4 transition-colors duration-150 group-hover:border-[var(--am-primary)]/45 group-focus-visible:ring-2 group-focus-visible:ring-[var(--am-primary)]"
              >
                <div className="min-w-0">
                  <h4 className="text-[16px] font-bold text-[var(--am-text-title)]">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-[13px] text-[var(--am-text-secondary)]">
                    {item.description}
                  </p>
                </div>

                <ChevronRight
                  className="h-4 w-4 shrink-0 text-[var(--am-primary)] transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
