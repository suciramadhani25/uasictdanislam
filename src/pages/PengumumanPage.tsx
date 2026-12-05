import { Card } from '../components/ui';
import { useData } from '../contexts/DataContext';

export function PengumumanPage() {
  const { publikPengumuman } = useData();

  return (
    <div className="mx-auto max-w-[1200px] px-6 sm:px-10 pt-9 pb-16 sm:pt-11 sm:pb-20">
      <header>
        <h1 className="text-[32px] sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.15] text-[var(--am-text-title)]">
          Pengumuman
        </h1>
        <p className="mt-2 text-[15px] text-[var(--am-text-secondary)]">
          Informasi resmi untuk seluruh pengunjung.
        </p>
      </header>

      <section aria-label="Daftar pengumuman" className="mt-9 space-y-4">
        {publikPengumuman.length === 0 ? (
          <Card padding="none" className="px-6 py-8 text-center">
            <p className="text-[15px] font-semibold text-[var(--am-text-title)]">
              Belum ada pengumuman
            </p>
            <p className="mt-1 text-[13px] text-[var(--am-text-secondary)]">
              Informasi resmi untuk pengunjung akan tampil di sini.
            </p>
          </Card>
        ) : (
          publikPengumuman.map((item) => (
            <Card
              key={item.id}
              padding="none"
              className="min-h-[124px] px-6 py-5 sm:px-7 sm:py-6"
            >
              <h2 className="text-[18px] font-bold text-[var(--am-text-title)]">
                {item.judul}
              </h2>
              <p className="mt-2 text-[14px] leading-relaxed text-[var(--am-text-secondary)]">
                {item.isi}
              </p>
            </Card>
          ))
        )}
      </section>
    </div>
  );
}
