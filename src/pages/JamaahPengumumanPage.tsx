import { Badge, Card } from '../components/ui';
import { useData } from '../contexts/DataContext';

export function JamaahPengumumanPage() {
  const { jamaahPengumuman } = useData();

  return (
    <div>
      <header>
        <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-[var(--am-text-title)]">
          Pengumuman
        </h1>
        <p className="mt-1 text-[14px] text-[var(--am-text-secondary)]">
          Informasi resmi Masjid Al-Amanah
        </p>
      </header>

      <section aria-label="Daftar pengumuman" className="mt-6 space-y-4">
        {jamaahPengumuman.length === 0 ? (
          <Card padding="none" className="px-6 py-8 text-center">
            <p className="text-[15px] font-semibold text-[var(--am-text-title)]">
              Belum ada pengumuman
            </p>
            <p className="mt-1 text-[13px] text-[var(--am-text-secondary)]">
              Informasi resmi yang sudah tayang akan muncul di sini.
            </p>
          </Card>
        ) : (
          jamaahPengumuman.map((item) => (
            <Card
              key={item.id}
              padding="none"
              className="min-h-[128px] px-6 py-5 sm:py-5.5"
            >
              <Badge
                variant="default"
                className="rounded-full px-3 py-0.5 text-[10.5px] font-semibold tracking-[0.06em] uppercase text-[var(--am-text-title)]"
              >
                PENGUMUMAN
              </Badge>
              <h2 className="mt-3 text-[17.5px] font-bold text-[var(--am-text-title)]">
                {item.judul}
              </h2>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--am-text-secondary)]">
                {item.isi}
              </p>
            </Card>
          ))
        )}
      </section>
    </div>
  );
}
