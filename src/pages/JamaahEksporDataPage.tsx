import { Button, Card, useToast } from '../components/ui';
import { useAccessLog } from '../contexts/AccessLogContext';
import { useAuth } from '../contexts/AuthContext';

export function JamaahEksporDataPage() {
  const { user } = useAuth();
  const { addLog } = useAccessLog();
  const { showToast } = useToast();

  const handleDownloadSimulation = () => {
    if (!user) {
      showToast({
        title: 'Gagal mengunduh',
        description: 'Data akun tidak tersedia.',
        variant: 'error',
      });
      return;
    }

    const exportPayload = {
      exportedAt: new Date().toISOString(),
      source: 'AmanahMasjid (Simulasi Klien)',
      data: {
        id: user.id,
        nama: user.name,
        email: user.email,
        peran: user.role,
        nomorTelepon: user.phone ?? null,
        alamat: user.address ?? null,
        createdAt: user.createdAt,
      },
    };

    const jsonString = JSON.stringify(exportPayload, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `data-pribadi-${user.id}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);

    addLog(user.role, 'Ekspor data sendiri');

    showToast({
      title: 'Data berhasil diunduh',
      description: 'Salinan data pribadi (JSON) berhasil dibuat.',
      variant: 'success',
    });
  };

  return (
    <div>
      <header>
        <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-[var(--am-text-title)]">
          Ekspor Data
        </h1>
      </header>

      <Card padding="none" className="mt-5 px-6 py-6 sm:px-7 sm:py-6">
        <h2 className="text-[18px] font-bold text-[var(--am-text-title)]">
          Salinan data pribadi
        </h2>
        <p className="mt-2 text-[13.5px] text-[var(--am-text-secondary)]">
          Ekspor hanya mencakup data akun milik Anda. Sistem perlu memverifikasi identitas sebelum mengunduh.
        </p>

        <div className="mt-7">
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={handleDownloadSimulation}
            className="min-w-[200px] h-[44px] font-semibold"
          >
            Unduh Data (Simulasi)
          </Button>
        </div>
      </Card>

      <p className="mt-4 text-[12.5px] text-[var(--am-text-secondary)]">
        Simulasi UI: proses ekspor nyata memerlukan backend.
      </p>
    </div>
  );
}
