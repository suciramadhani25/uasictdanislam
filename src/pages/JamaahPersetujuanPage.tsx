import { Card } from '../components/ui';
import { useAuth } from '../contexts/AuthContext';

function formatConsentDate(isoDate?: string): string {
  if (!isoDate) {
    return '-';
  }

  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return '-';
  }

  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(parsed);
}

export function JamaahPersetujuanPage() {
  const { user } = useAuth();
  const formattedDate = formatConsentDate(user?.createdAt);

  return (
    <div>
      <header>
        <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-[var(--am-text-title)]">
          Riwayat Persetujuan
        </h1>
      </header>

      <Card padding="none" className="mt-5 px-6 py-6 sm:px-7 sm:py-6">
        <h2 className="text-[18px] font-bold text-[var(--am-text-title)]">
          Persetujuan pengelolaan data
        </h2>

        <p className="mt-3 text-[13.5px] text-[var(--am-text-secondary)] tabular-nums">
          Versi kebijakan: 1.0
        </p>

        <p className="mt-2 text-[13.5px] font-bold text-[var(--am-primary)]">
          Status: Disetujui
        </p>

        <p className="mt-2 text-[13px] text-[var(--am-text-secondary)] tabular-nums">
          Tanggal persetujuan: {formattedDate}
        </p>

        <p className="mt-4 text-[12.5px] text-[var(--am-text-secondary)]">
          Anda dapat mengajukan permintaan terkait data pribadi kapan pun.
        </p>
      </Card>
    </div>
  );
}
