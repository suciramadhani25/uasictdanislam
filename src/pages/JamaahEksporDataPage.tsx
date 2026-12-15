import { useState } from 'react';
import { Button, Card, FormField, useToast } from '../components/ui';
import { useAccessLog } from '../contexts/AccessLogContext';
import { useAuth } from '../contexts/AuthContext';
import { apiFetch, getErrorMessage } from '../lib/api';

export function JamaahEksporDataPage() {
  const { user } = useAuth();
  const { addLog } = useAccessLog();
  const { showToast } = useToast();
  const [password, setPassword] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    if (!user) {
      return;
    }

    setIsDownloading(true);
    try {
      const data = await apiFetch('/account/export', { method: 'POST', body: { password } });
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `data-pribadi-${user.id}.json`;
      anchor.click();
      URL.revokeObjectURL(url);

      setPassword('');
      addLog(user.role, 'Ekspor data sendiri');
      showToast({ title: 'Data berhasil diunduh', variant: 'success' });
    } catch (error) {
      showToast({
        title: 'Gagal mengunduh',
        description: getErrorMessage(error),
        variant: 'error',
      });
    } finally {
      setIsDownloading(false);
    }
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
          Ekspor hanya mencakup data akun milik Anda. Masukkan password untuk verifikasi.
        </p>

        <div className="mt-5 max-w-[380px]">
          <FormField
            label="Password akun"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="mt-5">
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={handleDownload}
            disabled={!password || isDownloading}
            className="min-w-[200px] h-[44px] font-semibold"
          >
            {isDownloading ? 'Mengunduh...' : 'Unduh Data'}
          </Button>
        </div>
      </Card>
    </div>
  );
}